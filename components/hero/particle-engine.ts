import * as THREE from "three";
import { FluidSim } from "./fluid";
import { fullscreenVert, pointsFrag, pointsVert, simulationFrag, spacerDims } from "./shaders";

/**
 * Framework-free core of the hero particle field: a GPU particle cloud that settles onto the
 * Week 3 CAD part (hex spacer, `Spacer (1).step`) and is stirred by the cursor through a 2D
 * stable-fluids simulation. `ParticleField` (particle-field.tsx) wraps this for React.
 *
 * Returns null (and leaves the canvas blank) when WebGL2 or float/half-float render targets
 * are unavailable, so the caller can show its fallback.
 */

export interface ParticleEngineOptions {
  /** Element whose size the canvas follows. Defaults to the canvas's parent. */
  container?: HTMLElement | null;
  /** Force the low-count mobile mode (default: width < 768 or coarse pointer). */
  mobile?: boolean;
  /** Force reduced motion (default: the `prefers-reduced-motion: reduce` media query). */
  reducedMotion?: boolean;
  /** TEMP tuning hook (harness only). */
  tune?: { euler?: [number, number, number]; scale?: number; halfLengthMm?: number; x?: number; y?: number; bore?: number; ends?: number; size?: number; k?: number; far?: number; steps?: number };
}

export interface ParticleEngine {
  dispose(): void;
}

/* --- Scene constants -------------------------------------------------------------------- */

const CAMERA_BASE = new THREE.Vector3(-1.17, 0, 6);
const ACCENT = new THREE.Color(0.98, 0.35, 0.16); // KMUTT orange #FA5A28 (raw shader values)

/** Group placement on a landscape (>= 1.6 aspect) viewport. */
const GROUP_POSITION = new THREE.Vector3(0.343, 0.16, -1);
const GROUP_SCALE = 2.5;
/**
 * The group is pushed back along the camera ray through GROUP_POSITION (and scaled up by the
 * same factor, so its screen size is unchanged). The sprite size ramps with camera distance
 * (smoothstep(3, 15, d)), so at the original depth the near end of the part was culled.
 */
const GROUP_DEPTH = 1.15;

/** Part orientation (radians, applied Z(roll) -> X(pitch) -> Y(yaw)): end face toward camera. */
const SHAPE_EULER = new THREE.Euler(0.55, -0.6, 0.2, "YXZ");
/** Visual half-length of the spacer in mm (true part: 20; 16 keeps it from reading as a needle). */
const SPACER_HALF_LENGTH_MM = 16;
/** Share of particles reserved for the bore wall / end faces (see shaders.ts). */
const SURFACE_BIAS = { bore: 0.09, ends: 0.22, far: 0.2 };

const DESKTOP_SIDE = 512; // 262,144 points
const MOBILE_SIDE = 128; // 16,384 points
const REDUCED_MOTION_STEPS = 240;

/* --- Helpers ---------------------------------------------------------------------------- */

const clampMap = (v: number, inMin: number, inMax: number, outMin: number, outMax: number): number => {
  const t = Math.min(Math.max((v - inMin) / (inMax - inMin), 0), 1);
  return outMin + (outMax - outMin) * t;
};

/** True if a 4x4 texture of the given format can be rendered to (framebuffer completeness). */
function canRenderTo(gl: WebGL2RenderingContext, internalFormat: number, type: number): boolean {
  const tex = gl.createTexture();
  const fb = gl.createFramebuffer();
  let ok = false;
  if (tex && fb) {
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, 4, 4, 0, gl.RGBA, type, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.bindTexture(gl.TEXTURE_2D, null);
  }
  if (fb) gl.deleteFramebuffer(fb);
  if (tex) gl.deleteTexture(tex);
  return ok;
}

function loseContext(gl: WebGL2RenderingContext): void {
  gl.getExtension("WEBGL_lose_context")?.loseContext();
}

interface Capabilities {
  positionType: THREE.TextureDataType;
  fluidType: THREE.TextureDataType;
  fluidLinear: boolean;
}

function probe(gl: WebGL2RenderingContext): Capabilities | null {
  gl.getExtension("EXT_color_buffer_float");
  gl.getExtension("EXT_color_buffer_half_float");
  const floatLinear = gl.getExtension("OES_texture_float_linear") !== null;
  const float = canRenderTo(gl, gl.RGBA32F, gl.FLOAT);
  const half = canRenderTo(gl, gl.RGBA16F, gl.HALF_FLOAT);
  if (!float && !half) return null;
  return {
    // Positions need 32-bit precision for the tiny per-frame steps; half float is a last resort.
    positionType: float ? THREE.FloatType : THREE.HalfFloatType,
    fluidType: half ? THREE.HalfFloatType : THREE.FloatType,
    fluidLinear: half || floatLinear,
  };
}

/* --- Engine ----------------------------------------------------------------------------- */

export function createParticleEngine(
  canvas: HTMLCanvasElement,
  options: ParticleEngineOptions = {},
): ParticleEngine | null {
  if (typeof window === "undefined") return null;
  const container = options.container ?? canvas.parentElement;
  if (!container) return null;

  let gl: WebGL2RenderingContext | null = null;
  try {
    gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: true,
      preserveDrawingBuffer: false,
      powerPreference: "high-performance",
    });
  } catch {
    gl = null;
  }
  if (!gl) return null;

  const caps = probe(gl);
  if (!caps) {
    loseContext(gl);
    return null;
  }

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: false, depth: false, stencil: false });
  } catch {
    loseContext(gl);
    return null;
  }
  renderer.setClearColor(0x000000, 1);
  renderer.autoClear = true;

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reduced = options.reducedMotion ?? motionQuery.matches;
  const mobile =
    options.mobile ?? (window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches);

  /* Camera + group */
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 1000);
  camera.position.copy(CAMERA_BASE);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();

  const scene = new THREE.Scene();
  const group = new THREE.Group();
  group.position.copy(GROUP_POSITION);
  group.scale.setScalar(GROUP_SCALE);
  scene.add(group);

  /* Particle data */
  const side = mobile ? MOBILE_SIDE : DESKTOP_SIDE;
  const count = side * side;
  const uvs = new Float32Array(count * 2);
  const randoms = new Float32Array(count * 4);
  const origins = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    uvs[i * 2] = ((i % side) + 0.5) / side;
    uvs[i * 2 + 1] = (Math.floor(i / side) + 0.5) / side;
    for (let k = 0; k < 4; k++) randoms[i * 4 + k] = Math.random();
    origins[i * 4] = Math.random() * 2 - 1;
    origins[i * 4 + 1] = Math.random() * 2 - 1;
    origins[i * 4 + 2] = Math.random() * 2 - 1;
    origins[i * 4 + 3] = 1;
  }

  const dataTexture = (data: Float32Array<ArrayBuffer>): THREE.DataTexture => {
    const t = new THREE.DataTexture(data, side, side, THREE.RGBAFormat, THREE.FloatType);
    t.minFilter = THREE.NearestFilter;
    t.magFilter = THREE.NearestFilter;
    t.generateMipmaps = false;
    t.needsUpdate = true;
    return t;
  };
  const originTexture = dataTexture(origins);
  const randomTexture = dataTexture(randoms);

  const simTargetOptions: THREE.RenderTargetOptions = {
    type: caps.positionType,
    format: THREE.RGBAFormat,
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    wrapS: THREE.ClampToEdgeWrapping,
    wrapT: THREE.ClampToEdgeWrapping,
    depthBuffer: false,
    stencilBuffer: false,
    generateMipmaps: false,
  };
  let posRead = new THREE.WebGLRenderTarget(side, side, simTargetOptions);
  let posWrite = new THREE.WebGLRenderTarget(side, side, simTargetOptions);

  /* Fluid (cursor) */
  const fluid = new FluidSim(renderer, { type: caps.fluidType, linear: caps.fluidLinear });
  const maskTarget = new THREE.WebGLRenderTarget(1, 1, {
    type: THREE.UnsignedByteType,
    format: THREE.RGBAFormat,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: false,
    stencilBuffer: false,
    generateMipmaps: false,
  });

  /* Simulation pass */
  const shapeRotation = new THREE.Matrix3().setFromMatrix4(
    new THREE.Matrix4()
      .makeRotationFromEuler(options.tune?.euler ? new THREE.Euler(...options.tune.euler, "YXZ") : SHAPE_EULER)
      .transpose(),
  );
  const simMaterial = new THREE.ShaderMaterial({
    vertexShader: fullscreenVert,
    fragmentShader: simulationFrag(spacerDims(options.tune?.halfLengthMm ?? SPACER_HALF_LENGTH_MM), {
      bore: options.tune?.bore ?? SURFACE_BIAS.bore,
      ends: options.tune?.ends ?? SURFACE_BIAS.ends,
      far: options.tune?.far ?? SURFACE_BIAS.far,
    }),
    uniforms: {
      uPositions: { value: originTexture },
      uOrigin: { value: originTexture },
      uRandom: { value: randomTexture },
      uFluidVelocity: { value: fluid.velocityTexture },
      uFluidMask: { value: maskTarget.texture },
      uTime: { value: 0 },
      uHz: { value: 1 },
      uProjection: { value: new THREE.Matrix4() },
      uModel: { value: new THREE.Matrix4() },
      uCameraRotation: { value: new THREE.Matrix3() },
      uShapeRot: { value: shapeRotation },
    },
    depthTest: false,
    depthWrite: false,
    blending: THREE.NoBlending,
  });
  const quadGeometry = new THREE.PlaneGeometry(2, 2);
  const simScene = new THREE.Scene();
  const simCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const simQuad = new THREE.Mesh(quadGeometry, simMaterial);
  simQuad.frustumCulled = false;
  simScene.add(simQuad);

  /* Points */
  const geometry = new THREE.BufferGeometry();
  // `position` only sets the draw count; real positions come from the simulation texture.
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geometry.setAttribute("random", new THREE.BufferAttribute(randoms, 4));
  const pointsMaterial = new THREE.ShaderMaterial({
    vertexShader: pointsVert,
    fragmentShader: pointsFrag,
    uniforms: {
      uPositions: { value: originTexture },
      uDPR: { value: 1 },
      uSize: { value: options.tune?.size ?? 0.04 },
      uTime: { value: 0 },
      uAccent: { value: new THREE.Vector3(ACCENT.r, ACCENT.g, ACCENT.b) },
    },
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthTest: true,
    depthWrite: false,
  });
  const points = new THREE.Points(geometry, pointsMaterial);
  points.frustumCulled = false;
  group.add(points);

  /* State */
  let disposed = false;
  let raf = 0;
  let last = 0;
  let time = 0;
  let steps = 0;
  let inView = true;
  const pointer = { x: 0, y: 0, has: false, fresh: false, lastEvent: 0 };
  const prevPointer = new THREE.Vector2();
  let lastSplat = -Infinity;
  const gazeTarget = new THREE.Vector3();
  const splatA = new THREE.Vector2();
  const splatB = new THREE.Vector2();
  const splatForce = new THREE.Vector2();

  const layout = (aspect: number): void => {
    // Landscape: the part sits right of centre. Narrower screens: shrink to fit and drift to centre.
    const t = clampMap(aspect, 0.6, 1.6, 0, 1);
    const fit = clampMap(aspect, 0.4, 1.35, 0.5, 1);
    const k = options.tune?.k ?? GROUP_DEPTH;
    group.position.set(THREE.MathUtils.lerp(0.18, options.tune?.x ?? GROUP_POSITION.x, t), options.tune?.y ?? GROUP_POSITION.y, GROUP_POSITION.z);
    group.position.sub(CAMERA_BASE).multiplyScalar(k).add(CAMERA_BASE);
    group.scale.setScalar((options.tune?.scale ?? GROUP_SCALE) * fit * k);
    group.updateMatrixWorld();
  };

  const simulate = (hz: number): void => {
    const u = simMaterial.uniforms;
    u.uPositions.value = steps === 0 ? originTexture : posRead.texture;
    u.uTime.value = time;
    u.uHz.value = hz;
    (u.uProjection.value as THREE.Matrix4).multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    (u.uModel.value as THREE.Matrix4).copy(group.matrixWorld);
    (u.uCameraRotation.value as THREE.Matrix3).setFromMatrix4(camera.matrixWorld);
    u.uFluidVelocity.value = fluid.velocityTexture;
    renderer.setRenderTarget(posWrite);
    renderer.render(simScene, simCamera);
    const t = posRead;
    posRead = posWrite;
    posWrite = t;
    steps++;
  };

  const draw = (): void => {
    pointsMaterial.uniforms.uPositions.value = posRead.texture;
    pointsMaterial.uniforms.uTime.value = time;
    renderer.setRenderTarget(null);
    renderer.render(scene, camera);
  };

  const updatePointer = (now: number, rect: DOMRect): void => {
    if (!pointer.has || reduced || rect.width < 1 || rect.height < 1) return;
    if (pointer.fresh) {
      prevPointer.set(pointer.x, pointer.y);
      pointer.fresh = false;
    }
    const dx = pointer.x - prevPointer.x;
    const dy = pointer.y - prevPointer.y;
    const len = Math.hypot(dx, dy);
    if (len > 0.01) {
      const radius = clampMap(len, 0, 5, 0, 60) * 0.6 * (mobile ? 0.8 : 1);
      const mult = clampMap(len, 0, 15, 0, 10);
      splatB.set((pointer.x - rect.left) / rect.width, 1 - (pointer.y - rect.top) / rect.height);
      if (now - lastSplat > 50) splatA.copy(splatB);
      else splatA.set((prevPointer.x - rect.left) / rect.width, 1 - (prevPointer.y - rect.top) / rect.height);
      splatForce.set(dx * mult, -dy * mult);
      fluid.splat(splatA, splatB, splatForce, radius / 200, rect.width / rect.height);
      lastSplat = now;
    }
    prevPointer.set(pointer.x, pointer.y);
  };

  const updateCamera = (hz: number, rect: DOMRect): void => {
    let mx = 0;
    let my = 0;
    if (pointer.has && !reduced && rect.width > 0 && rect.height > 0) {
      mx = THREE.MathUtils.clamp(((pointer.x - rect.left) / rect.width) * 2 - 1, -1, 1);
      my = THREE.MathUtils.clamp(((pointer.y - rect.top) / rect.height) * 2 - 1, -1, 1);
    }
    gazeTarget.set(CAMERA_BASE.x - mx, CAMERA_BASE.y + my * 2, CAMERA_BASE.z);
    camera.position.lerp(gazeTarget, 1 - Math.pow(0.95, hz));
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
  };

  const tick = (now: number): void => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(Math.max((now - last) / 1000, 0), 1 / 20);
    last = now;
    const hz = dt * 60;
    time += dt;

    const rect = canvas.getBoundingClientRect();
    updatePointer(now, rect);
    updateCamera(hz, rect);
    fluid.step();
    fluid.renderMask(maskTarget);
    simulate(hz);
    draw();
  };

  const loopShouldRun = (): boolean => !disposed && !reduced && inView && !document.hidden;

  const updateLoop = (): void => {
    if (loopShouldRun()) {
      if (raf === 0) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    } else if (raf !== 0) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };

  const renderStill = (): void => {
    if (disposed || steps === 0) return;
    draw();
  };

  const settle = (): void => {
    // Reduced motion: form the shape off-screen, then show a single still frame.
    camera.position.copy(CAMERA_BASE);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
    while (steps < (options.tune?.steps ?? REDUCED_MOTION_STEPS)) {
      simulate(1);
      time += 1 / 60;
    }
    renderStill();
  };

  const resize = (): void => {
    if (disposed) return;
    const w = Math.max(1, Math.round(container.clientWidth));
    const h = Math.max(1, Math.round(container.clientHeight));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    pointsMaterial.uniforms.uDPR.value = dpr;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    layout(w / h);
    maskTarget.setSize(w, h);
    // Resizing clears the drawing buffer; repaint when the loop isn't going to.
    if (raf === 0) renderStill();
  };

  /* Input */
  const setPointer = (x: number, y: number, forceFresh: boolean): void => {
    const now = performance.now();
    if (forceFresh || !pointer.has || now - pointer.lastEvent > 100) pointer.fresh = true;
    pointer.x = x;
    pointer.y = y;
    pointer.has = true;
    pointer.lastEvent = now;
  };
  const onPointerMove = (e: PointerEvent): void => setPointer(e.clientX, e.clientY, false);
  const onTouch = (e: TouchEvent): void => {
    const t = e.touches[0];
    if (t) setPointer(t.clientX, t.clientY, e.type === "touchstart");
  };
  const onMotionChange = (): void => {
    if (options.reducedMotion !== undefined) return;
    reduced = motionQuery.matches;
    if (reduced && steps < REDUCED_MOTION_STEPS) settle();
    updateLoop();
  };

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("touchstart", onTouch, { passive: true });
  window.addEventListener("touchmove", onTouch, { passive: true });
  document.addEventListener("visibilitychange", updateLoop);
  motionQuery.addEventListener("change", onMotionChange);

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  const intersectionObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) inView = entry.isIntersecting;
    updateLoop();
  });
  intersectionObserver.observe(canvas);

  resize();
  if (reduced) settle();
  updateLoop();

  return {
    dispose(): void {
      if (disposed) return;
      disposed = true;
      if (raf !== 0) cancelAnimationFrame(raf);
      raf = 0;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      document.removeEventListener("visibilitychange", updateLoop);
      motionQuery.removeEventListener("change", onMotionChange);

      fluid.dispose();
      posRead.dispose();
      posWrite.dispose();
      maskTarget.dispose();
      originTexture.dispose();
      randomTexture.dispose();
      geometry.dispose();
      pointsMaterial.dispose();
      simMaterial.dispose();
      quadGeometry.dispose();
      renderer.dispose();
      if (gl) loseContext(gl);
    },
  };
}
