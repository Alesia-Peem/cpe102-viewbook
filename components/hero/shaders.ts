/**
 * GLSL for the hero particle field. All shaders run through THREE.ShaderMaterial, so three
 * prepends `#version 300 es` plus the GLSL1 compatibility defines (`attribute`, `varying`,
 * `gl_FragColor`); we call `texture()` directly.
 */

/* ------------------------------------------------------------------------------------------ */
/* Shared fullscreen vertex shaders                                                           */
/* ------------------------------------------------------------------------------------------ */

/** Plain fullscreen quad (PlaneGeometry(2, 2)), passes uv through. */
export const fullscreenVert = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

/** Fullscreen quad that also hands the four neighbouring texel coordinates to the fragment. */
export const fluidBaseVert = /* glsl */ `
uniform vec2 texelSize;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
void main() {
  vUv = uv;
  vL = vUv - vec2(texelSize.x, 0.0);
  vR = vUv + vec2(texelSize.x, 0.0);
  vT = vUv + vec2(0.0, texelSize.y);
  vB = vUv - vec2(0.0, texelSize.y);
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

/* ------------------------------------------------------------------------------------------ */
/* Stable-fluids passes (after Pavel Dobryakov's WebGL-Fluid-Simulation, MIT)                 */
/* ------------------------------------------------------------------------------------------ */

const fluidVaryings = /* glsl */ `
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
`;

/** Adds a gaussian "stroke" (capsule from uPointA to uPointB) of uColor to uTarget. */
export const splatFrag = /* glsl */ `
uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec3 uColor;
uniform vec2 uPointA;
uniform vec2 uPointB;
uniform float uRadius;
varying vec2 vUv;
void main() {
  vec2 p = vUv;
  vec2 a = uPointA;
  vec2 b = uPointB;
  p.x *= aspectRatio;
  a.x *= aspectRatio;
  b.x *= aspectRatio;
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-8), 0.0, 1.0);
  vec2 d = pa - ba * h;
  float s = exp(-dot(d, d) / (uRadius * uRadius));
  vec3 base = texture(uTarget, vUv).xyz;
  gl_FragColor = vec4(base + s * uColor, 1.0);
}
`;

export const curlFrag = /* glsl */ `
uniform sampler2D uVelocity;
${fluidVaryings}
void main() {
  float L = texture(uVelocity, vL).y;
  float R = texture(uVelocity, vR).y;
  float T = texture(uVelocity, vT).x;
  float B = texture(uVelocity, vB).x;
  float vorticity = R - L - T + B;
  gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
}
`;

export const vorticityFrag = /* glsl */ `
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float curl;
uniform float dt;
${fluidVaryings}
void main() {
  float L = texture(uCurl, vL).x;
  float R = texture(uCurl, vR).x;
  float T = texture(uCurl, vT).x;
  float B = texture(uCurl, vB).x;
  float C = texture(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 0.0001;
  force *= curl * C;
  force.y *= -1.0;
  vec2 velocity = texture(uVelocity, vUv).xy;
  velocity += force * dt;
  velocity = clamp(velocity, vec2(-1000.0), vec2(1000.0));
  gl_FragColor = vec4(velocity, 0.0, 1.0);
}
`;

export const divergenceFrag = /* glsl */ `
uniform sampler2D uVelocity;
${fluidVaryings}
void main() {
  float L = texture(uVelocity, vL).x;
  float R = texture(uVelocity, vR).x;
  float T = texture(uVelocity, vT).y;
  float B = texture(uVelocity, vB).y;
  vec2 C = texture(uVelocity, vUv).xy;
  if (vL.x < 0.0) { L = -C.x; }
  if (vR.x > 1.0) { R = -C.x; }
  if (vT.y > 1.0) { T = -C.y; }
  if (vB.y < 0.0) { B = -C.y; }
  float div = 0.5 * (R - L + T - B);
  gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
}
`;

/** Multiplies a field by a constant (pressure dissipation between frames). */
export const scaleFrag = /* glsl */ `
uniform sampler2D uTexture;
uniform float value;
varying vec2 vUv;
void main() {
  gl_FragColor = value * texture(uTexture, vUv);
}
`;

export const pressureFrag = /* glsl */ `
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
${fluidVaryings}
void main() {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  float divergence = texture(uDivergence, vUv).x;
  float pressure = (L + R + B + T - divergence) * 0.25;
  gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
}
`;

export const gradientSubtractFrag = /* glsl */ `
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
${fluidVaryings}
void main() {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  vec2 velocity = texture(uVelocity, vUv).xy;
  velocity -= vec2(R - L, T - B);
  gl_FragColor = vec4(velocity, 0.0, 1.0);
}
`;

export const advectionFrag = /* glsl */ `
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 texelSize;
uniform float dt;
uniform float dissipation;
varying vec2 vUv;
void main() {
  vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * texelSize;
  vec4 value = dissipation * texture(uSource, coord);
  // A hard cursor sweep must never leave NaN/Inf behind: they would never decay away.
  if (any(isnan(value)) || any(isinf(value))) value = vec4(0.0);
  gl_FragColor = value;
}
`;

/** Density -> viewport-sized mask; alpha carries the strongest channel. */
export const maskFrag = /* glsl */ `
uniform sampler2D uDensity;
varying vec2 vUv;
void main() {
  vec3 c = texture(uDensity, vUv).rgb;
  gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)));
}
`;

/* ------------------------------------------------------------------------------------------ */
/* Particle position simulation                                                               */
/* ------------------------------------------------------------------------------------------ */

/**
 * Proportions of `Spacer (1).step` (Week 3 CAD part): hexagonal prism, 10 mm across corners
 * (circumradius 5), 40 mm long (half-length 20), 3 mm through-hole (bore radius 1.5).
 * Scaled so the part's bounding sphere has radius SHAPE_FIT.
 */
export const SPACER_MM = { circumradius: 5, halfLength: 20, bore: 1.5 } as const;

export interface SpacerDims {
  /** circumradius (centre to corner) */
  R: number;
  /** half-length along the axis */
  H: number;
  /** bore radius */
  r: number;
}

/** Scale the part (in mm) so its bounding sphere has radius `fit`. */
export function spacerDims(halfLengthMm: number = SPACER_MM.halfLength, fit = 0.62): SpacerDims {
  const s = fit / Math.hypot(SPACER_MM.circumradius, halfLengthMm);
  return { R: SPACER_MM.circumradius * s, H: halfLengthMm * s, r: SPACER_MM.bore * s };
}

const glslFloat = (n: number): string => {
  const s = n.toFixed(6);
  return s.includes(".") ? s : `${s}.0`;
};

export interface SurfaceBias {
  /** Share of particles that settle only on the bore wall (inside the through-hole). */
  bore: number;
  /** Share of particles that settle only on the hexagonal end faces. */
  ends: number;
  /** Fraction of the end-face share that goes to the -z end face (the far one as oriented). */
  far: number;
}

export function simulationFrag(dims: SpacerDims, bias: SurfaceBias): string {
  return /* glsl */ `
uniform sampler2D uPositions;
uniform sampler2D uOrigin;
uniform sampler2D uRandom;
uniform sampler2D uFluidVelocity;
uniform sampler2D uFluidMask;
uniform float uTime;
uniform float uHz;
uniform mat4 uProjection;
uniform mat4 uModel;
uniform mat3 uCameraRotation;
uniform mat3 uShapeRot;
varying vec2 vUv;

const float HEX_R = ${glslFloat(dims.R)};
const float HEX_APOTHEM = ${glslFloat(dims.R * Math.cos(Math.PI / 6))};
const float HEX_H = ${glslFloat(dims.H)};
const float BORE_R = ${glslFloat(dims.r)};
const float BIAS_BORE = ${glslFloat(bias.bore)};
const float BIAS_ENDS = ${glslFloat(bias.bore + bias.ends)};
const float BIAS_FAR = ${glslFloat(bias.bore + bias.ends * bias.far)};

// Which surfaces this particle settles on: 0 = whole part, 1 = bore wall, 2 = -z end face,
// 3 = +z end face.
// Without the bias nearly every particle lands on the six long faces, and the end faces and
// through-hole (what makes it read as a spacer) stay almost empty.
float gTarget = 0.0;

/* --- Curl noise: analytic curl of three sine-sum potentials (Bridson et al. 2007) --- */
vec3 gradPotential(vec3 p, vec3 w0, vec3 w1, vec3 w2, vec3 ph) {
  return w0 * cos(dot(w0, p) + ph.x)
       + w1 * cos(dot(w1, p) + ph.y)
       + w2 * cos(dot(w2, p) + ph.z);
}

vec3 curlNoise(vec3 p) {
  vec3 g1 = gradPotential(p, vec3(1.7, -2.3, 0.9), vec3(-3.1, 0.7, 2.6), vec3(0.6, 3.9, -1.8), vec3(0.0, 1.3, 2.9));
  vec3 g2 = gradPotential(p, vec3(-2.6, 1.1, 3.3), vec3(2.2, -3.4, -0.5), vec3(-0.8, -1.9, -3.7), vec3(4.1, 0.6, 5.2));
  vec3 g3 = gradPotential(p, vec3(3.5, 2.8, -1.2), vec3(-1.4, 2.5, 3.1), vec3(2.9, -0.4, 1.6), vec3(2.2, 3.7, 0.9));
  vec3 c = vec3(g3.y - g2.z, g1.z - g3.x, g2.x - g1.y);
  return c / max(length(c), 1e-5);
}

/* --- Shape: the Week 3 hex spacer (hexagonal prism minus axial bore) --- */
// Hexagonal prism, axis = z, flats at y = +-apothem (after Inigo Quilez).
float sdHexPrism(vec3 p, float apothem, float halfLength) {
  const vec3 k = vec3(-0.8660254, 0.5, 0.57735);
  p = abs(p);
  p.xy -= 2.0 * min(dot(k.xy, p.xy), 0.0) * k.xy;
  vec2 d = vec2(
    length(p.xy - vec2(clamp(p.x, -k.z * apothem, k.z * apothem), apothem)) * sign(p.y - apothem),
    p.z - halfLength
  );
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0));
}

// Smooth max: rounds the inside corner where the bore meets the end faces.
float smax(float a, float b, float k) {
  float h = clamp(0.5 - 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) + k * h * (1.0 - h);
}

// Edge rounding. With perfectly sharp edges the surface swirl drives particles into the six long
// edges, where they pile up into bright lines within seconds; a small machining-style round
// keeps the gradient continuous so they flow over the edges and stay spread across the faces.
const float EDGE_R = HEX_APOTHEM * 0.14;

float sdfShape(vec3 p) {
  float r = length(p);
  if (r > 0.8) return r - 0.7;
  vec3 q = uShapeRot * p;
  float bore = length(q.xy) - BORE_R;
  if (gTarget > 1.5) {
    // One end face only: flat hexagon at z = -H (2) or +H (3) with the hole cut out.
    float zFace = gTarget > 2.5 ? q.z - HEX_H : q.z + HEX_H;
    return smax(sdHexPrism(vec3(q.xy, zFace), HEX_APOTHEM - EDGE_R, 0.0) - EDGE_R * 0.5, -bore, EDGE_R * 0.5);
  }
  if (gTarget > 0.5) {
    // Bore wall only: open tube of radius BORE_R spanning the part's length.
    return length(vec2(bore, max(abs(q.z) - HEX_H, 0.0)));
  }
  // Whole part: hexagonal prism minus the axial through-hole.
  return smax(sdHexPrism(q, HEX_APOTHEM - EDGE_R, HEX_H - EDGE_R) - EDGE_R, -bore, EDGE_R * 0.5);
}

vec3 sdfNormal(vec3 p) {
  const float h = 0.001;
  vec3 n = vec3(
    sdfShape(p + vec3(h, 0.0, 0.0)) - sdfShape(p - vec3(h, 0.0, 0.0)),
    sdfShape(p + vec3(0.0, h, 0.0)) - sdfShape(p - vec3(0.0, h, 0.0)),
    sdfShape(p + vec3(0.0, 0.0, h)) - sdfShape(p - vec3(0.0, 0.0, h))
  );
  float l = length(n);
  return l > 1e-8 ? n / l : vec3(0.0);
}

vec3 safeNormalize(vec3 v) {
  float l = length(v);
  return l > 1e-8 ? v / l : vec3(0.0);
}

void main() {
  vec3 pos = texture(uPositions, vUv).xyz;
  vec3 origin = texture(uOrigin, vUv).xyz;
  float bias = texture(uRandom, vUv).w;
  gTarget = bias < BIAS_BORE ? 1.0 : (bias < BIAS_FAR ? 2.0 : (bias < BIAS_ENDS ? 3.0 : 0.0));

  if (length(pos) > 0.7) pos /= 2.0;
  pos += curlNoise(pos * 0.1 + uTime * 0.05) * 0.0002 * uHz;

  vec3 g = sdfNormal(pos);
  float d = sdfShape(pos);
  pos += cross(safeNormalize(pos), g) * 0.0003 * min(uHz, 1.5);   // swirl along the surface (gentler than the ring it was tuned for)
  pos += -g * d * 0.5;                            // pull onto the surface
  pos += (origin - pos) * 0.0002 * uHz;           // gentle spring back

  vec4 clip = uProjection * uModel * vec4(pos, 1.0);
  if (clip.w > 0.0001) {
    vec2 suv = clip.xy / clip.w * 0.5 + 0.5;
    vec2 vel = texture(uFluidVelocity, suv).xy;
    float mask = texture(uFluidMask, suv).r;
    if (!(any(isnan(vel)) || any(isinf(vel)) || isnan(mask) || isinf(mask))) {
      vel = clamp(vel, vec2(-1000.0), vec2(1000.0));
      vec3 flow = uCameraRotation * vec3(vel, 0.0);
      pos += flow * 0.0001 * uHz * 0.4 * clamp(mask, 0.0, 1.0);
    }
  }
  // Never let a particle get lost for good: a bad value goes back to its origin and re-forms.
  if (any(isnan(pos)) || any(isinf(pos))) pos = origin;

  gl_FragColor = vec4(pos, 1.0);
}
`;
}

/* ------------------------------------------------------------------------------------------ */
/* Point sprites                                                                              */
/* ------------------------------------------------------------------------------------------ */

export const pointsVert = /* glsl */ `
uniform sampler2D uPositions;
uniform float uDPR;
uniform float uSize;
attribute vec4 random;
varying vec4 vRandom;
varying float vScale;
void main() {
  vec3 pos = texture(uPositions, uv).xyz;
  pos *= mix(1.0, 1.5, pow(random.y, 150.0));

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vec4 mv = viewMatrix * world;
  float distToCamera = distance(cameraPosition, world.xyz);
  float scale = smoothstep(3.0, 15.0, distToCamera) * mix(0.5, 1.0, random.z);
  float viewDistance = max(-mv.z, 1e-3);

  gl_PointSize = uSize * uDPR * 2.0 * scale * (1000.0 / viewDistance);
  gl_Position = projectionMatrix * mv;
  vRandom = random;
  vScale = scale;
}
`;

export const pointsFrag = /* glsl */ `
uniform float uTime;
uniform vec3 uAccent;
varying vec4 vRandom;
varying float vScale;

// Procedural stand-in for a 64x64 soft grey sphere matcap: key light upper-left, soft rim.
vec3 matcap(vec3 n) {
  vec3 l = normalize(vec3(-0.45, 0.6, 0.66));
  float diffuse = max(dot(n, l), 0.0);
  float rim = pow(1.0 - n.z, 2.0);
  float shade = 0.3 + 0.55 * diffuse + 0.15 * rim;
  return vec3(clamp(shade, 0.0, 1.0));
}

vec3 blendSoftLight(vec3 base, vec3 blend) {
  return mix(
    sqrt(base) * (2.0 * blend - 1.0) + 2.0 * base * (1.0 - blend),
    2.0 * base * blend + base * base * (1.0 - 2.0 * blend),
    step(blend, vec3(0.5))
  );
}

vec3 blendOverlay(vec3 base, vec3 blend) {
  return mix(
    1.0 - 2.0 * (1.0 - base) * (1.0 - blend),
    2.0 * base * blend,
    step(base, vec3(0.5))
  );
}

void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(c, c);
  if (r2 > 1.0) discard;
  if (vScale < 0.1) discard;

  vec3 color = vec3(mix(0.0, 0.2, vRandom.x));
  color = mix(color, uAccent, pow(vRandom.z, 100.0));
  float sparkle = 0.5 + (0.4 + sin(uTime * 4.0 + vRandom.y * 20.0)) * pow(vRandom.z, 10.0) * 2.5;
  color = max(color * sparkle, 0.0);

  vec3 n = vec3(c.x, -c.y, sqrt(1.0 - r2));
  vec3 mc = matcap(n);
  color = mix(color, blendSoftLight(color, mc), 0.8);
  color = mix(color, blendOverlay(color, mc), 0.2);

  gl_FragColor = vec4(color, 1.0);
}
`;
