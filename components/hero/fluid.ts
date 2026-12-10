import * as THREE from "three";
import {
  advectionFrag,
  curlFrag,
  divergenceFrag,
  fluidBaseVert,
  fullscreenVert,
  gradientSubtractFrag,
  maskFrag,
  pressureFrag,
  scaleFrag,
  splatFrag,
  vorticityFrag,
} from "./shaders";

/**
 * Classic GPU stable-fluids (curl -> vorticity -> divergence -> pressure -> gradient subtract
 * -> advect velocity -> advect density) on ping-pong render targets. Drives the cursor stir.
 */

export interface FluidOptions {
  simRes?: number;
  dyeRes?: number;
  /** Texture type for the fluid fields (HalfFloat preferred; Float where half isn't renderable). */
  type: THREE.TextureDataType;
  /** Linear filtering on the chosen type (false for Float without OES_texture_float_linear). */
  linear: boolean;
}

const VELOCITY_DISSIPATION = 0.98;
const DENSITY_DISSIPATION = 0.97;
const PRESSURE_DISSIPATION = 0.95;
const PRESSURE_ITERATIONS = 5;
const CURL = 30;
const DT = 1 / 60;

class DoubleTarget {
  read: THREE.WebGLRenderTarget;
  write: THREE.WebGLRenderTarget;
  constructor(size: number, opts: THREE.RenderTargetOptions) {
    this.read = new THREE.WebGLRenderTarget(size, size, opts);
    this.write = new THREE.WebGLRenderTarget(size, size, opts);
  }
  swap(): void {
    const t = this.read;
    this.read = this.write;
    this.write = t;
  }
  dispose(): void {
    this.read.dispose();
    this.write.dispose();
  }
}

type Uniforms = Record<string, THREE.IUniform>;

function pass(vertexShader: string, fragmentShader: string, uniforms: Uniforms): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    depthTest: false,
    depthWrite: false,
    blending: THREE.NoBlending,
  });
}

export class FluidSim {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly quad: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;

  private readonly velocity: DoubleTarget;
  private readonly density: DoubleTarget;
  private readonly pressure: DoubleTarget;
  private readonly divergence: THREE.WebGLRenderTarget;
  private readonly curl: THREE.WebGLRenderTarget;

  private readonly splatMat: THREE.ShaderMaterial;
  private readonly curlMat: THREE.ShaderMaterial;
  private readonly vorticityMat: THREE.ShaderMaterial;
  private readonly divergenceMat: THREE.ShaderMaterial;
  private readonly scaleMat: THREE.ShaderMaterial;
  private readonly pressureMat: THREE.ShaderMaterial;
  private readonly gradientMat: THREE.ShaderMaterial;
  private readonly advectionMat: THREE.ShaderMaterial;
  private readonly maskMat: THREE.ShaderMaterial;
  private readonly materials: THREE.ShaderMaterial[];

  constructor(renderer: THREE.WebGLRenderer, opts: FluidOptions) {
    this.renderer = renderer;
    const simRes = opts.simRes ?? 256;
    const dyeRes = opts.dyeRes ?? 512;
    const filter = opts.linear ? THREE.LinearFilter : THREE.NearestFilter;
    const rtOpts: THREE.RenderTargetOptions = {
      type: opts.type,
      format: THREE.RGBAFormat,
      minFilter: filter,
      magFilter: filter,
      wrapS: THREE.ClampToEdgeWrapping,
      wrapT: THREE.ClampToEdgeWrapping,
      depthBuffer: false,
      stencilBuffer: false,
      generateMipmaps: false,
    };
    const nearestOpts: THREE.RenderTargetOptions = {
      ...rtOpts,
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
    };

    this.velocity = new DoubleTarget(simRes, rtOpts);
    this.density = new DoubleTarget(dyeRes, rtOpts);
    this.pressure = new DoubleTarget(simRes, nearestOpts);
    this.divergence = new THREE.WebGLRenderTarget(simRes, simRes, nearestOpts);
    this.curl = new THREE.WebGLRenderTarget(simRes, simRes, nearestOpts);

    const simTexel = new THREE.Vector2(1 / simRes, 1 / simRes);

    this.splatMat = pass(fullscreenVert, splatFrag, {
      uTarget: { value: null },
      aspectRatio: { value: 1 },
      uColor: { value: new THREE.Vector3() },
      uPointA: { value: new THREE.Vector2() },
      uPointB: { value: new THREE.Vector2() },
      uRadius: { value: 0.1 },
    });
    this.curlMat = pass(fluidBaseVert, curlFrag, {
      texelSize: { value: simTexel },
      uVelocity: { value: null },
    });
    this.vorticityMat = pass(fluidBaseVert, vorticityFrag, {
      texelSize: { value: simTexel },
      uVelocity: { value: null },
      uCurl: { value: null },
      curl: { value: CURL },
      dt: { value: DT },
    });
    this.divergenceMat = pass(fluidBaseVert, divergenceFrag, {
      texelSize: { value: simTexel },
      uVelocity: { value: null },
    });
    this.scaleMat = pass(fullscreenVert, scaleFrag, {
      uTexture: { value: null },
      value: { value: PRESSURE_DISSIPATION },
    });
    this.pressureMat = pass(fluidBaseVert, pressureFrag, {
      texelSize: { value: simTexel },
      uPressure: { value: null },
      uDivergence: { value: null },
    });
    this.gradientMat = pass(fluidBaseVert, gradientSubtractFrag, {
      texelSize: { value: simTexel },
      uPressure: { value: null },
      uVelocity: { value: null },
    });
    this.advectionMat = pass(fullscreenVert, advectionFrag, {
      uVelocity: { value: null },
      uSource: { value: null },
      texelSize: { value: simTexel },
      dt: { value: DT },
      dissipation: { value: 1 },
    });
    this.maskMat = pass(fullscreenVert, maskFrag, { uDensity: { value: null } });

    this.materials = [
      this.splatMat,
      this.curlMat,
      this.vorticityMat,
      this.divergenceMat,
      this.scaleMat,
      this.pressureMat,
      this.gradientMat,
      this.advectionMat,
      this.maskMat,
    ];

    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.splatMat);
    this.quad.frustumCulled = false;
    this.scene.add(this.quad);
  }

  /** Current velocity field (xy = velocity in sim texels / second). */
  get velocityTexture(): THREE.Texture {
    return this.velocity.read.texture;
  }

  private blit(material: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget): void {
    this.quad.material = material;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.scene, this.camera);
  }

  /**
   * Splat a stroke from `a` to `b` (UV, origin bottom-left). Velocity gets `force` added,
   * density gets white. `radius` is in UV units of the viewport height (aspect-corrected).
   */
  splat(a: THREE.Vector2, b: THREE.Vector2, force: THREE.Vector2, radius: number, aspect: number): void {
    const u = this.splatMat.uniforms;
    u.aspectRatio.value = aspect;
    (u.uPointA.value as THREE.Vector2).copy(a);
    (u.uPointB.value as THREE.Vector2).copy(b);
    u.uRadius.value = Math.max(radius, 1e-4);

    u.uTarget.value = this.velocity.read.texture;
    (u.uColor.value as THREE.Vector3).set(force.x, force.y, 1);
    this.blit(this.splatMat, this.velocity.write);
    this.velocity.swap();

    u.uTarget.value = this.density.read.texture;
    (u.uColor.value as THREE.Vector3).set(1, 1, 1);
    this.blit(this.splatMat, this.density.write);
    this.density.swap();
  }

  step(): void {
    this.curlMat.uniforms.uVelocity.value = this.velocity.read.texture;
    this.blit(this.curlMat, this.curl);

    this.vorticityMat.uniforms.uVelocity.value = this.velocity.read.texture;
    this.vorticityMat.uniforms.uCurl.value = this.curl.texture;
    this.blit(this.vorticityMat, this.velocity.write);
    this.velocity.swap();

    this.divergenceMat.uniforms.uVelocity.value = this.velocity.read.texture;
    this.blit(this.divergenceMat, this.divergence);

    this.scaleMat.uniforms.uTexture.value = this.pressure.read.texture;
    this.blit(this.scaleMat, this.pressure.write);
    this.pressure.swap();

    this.pressureMat.uniforms.uDivergence.value = this.divergence.texture;
    for (let i = 0; i < PRESSURE_ITERATIONS; i++) {
      this.pressureMat.uniforms.uPressure.value = this.pressure.read.texture;
      this.blit(this.pressureMat, this.pressure.write);
      this.pressure.swap();
    }

    this.gradientMat.uniforms.uPressure.value = this.pressure.read.texture;
    this.gradientMat.uniforms.uVelocity.value = this.velocity.read.texture;
    this.blit(this.gradientMat, this.velocity.write);
    this.velocity.swap();

    const adv = this.advectionMat.uniforms;
    adv.uVelocity.value = this.velocity.read.texture;
    adv.uSource.value = this.velocity.read.texture;
    adv.dissipation.value = VELOCITY_DISSIPATION;
    this.blit(this.advectionMat, this.velocity.write);
    this.velocity.swap();

    adv.uVelocity.value = this.velocity.read.texture;
    adv.uSource.value = this.density.read.texture;
    adv.dissipation.value = DENSITY_DISSIPATION;
    this.blit(this.advectionMat, this.density.write);
    this.density.swap();
  }

  /** Render the density field into `target` (viewport-sized mask, alpha = max(r, g, b)). */
  renderMask(target: THREE.WebGLRenderTarget): void {
    this.maskMat.uniforms.uDensity.value = this.density.read.texture;
    this.blit(this.maskMat, target);
  }

  dispose(): void {
    this.velocity.dispose();
    this.density.dispose();
    this.pressure.dispose();
    this.divergence.dispose();
    this.curl.dispose();
    for (const m of this.materials) m.dispose();
    this.quad.geometry.dispose();
  }
}
