// The particle field: one set of points with three formations (globe, neural
// network, horizon), plus the lines and signals that belong to each.
import * as THREE from "three";

const RADIUS = 2.55;
const LAYERS = [4, 7, 9, 7, 4];

// Islamabad, then the markets listed on the About page.
const HOME: [number, number] = [33.69, 73.05];
const MARKETS: [number, number][] = [
  [40.71, -74.0],
  [51.5, -0.12],
  [43.65, -79.38],
  [52.52, 13.4],
  [-33.87, 151.21],
  [25.2, 55.27],
  [24.71, 46.67],
];

export const GLOBE_TILT = (HOME[0] * 0.5 * Math.PI) / 180;
export const GLOBE_SPIN = (-62 * Math.PI) / 180;

function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function onSphere(lat: number, lon: number, r = RADIUS) {
  const a = (lat * Math.PI) / 180;
  const o = (lon * Math.PI) / 180;
  return new THREE.Vector3(
    r * Math.cos(a) * Math.sin(o),
    r * Math.sin(a),
    r * Math.cos(a) * Math.cos(o),
  );
}

const common = /* glsl */ `
  uniform float uTime, uShape, uIntro, uSpin, uTilt;
  vec3 spinGlobe(vec3 p) {
    float c = cos(uSpin), s = sin(uSpin);
    p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
    c = cos(uTilt); s = sin(uTilt);
    return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z);
  }
`;

const pointVertex = /* glsl */ `
  ${common}
  attribute vec3 aNet, aHorizon;
  attribute float aSeed;
  uniform float uSize;
  varying float vSeed, vDepth;

  float stagger(float t) { return smoothstep(0.0, 1.0, clamp((t - aSeed * 0.35) / 0.65, 0.0, 1.0)); }

  void main() {
    vec3 globe = spinGlobe(position);
    vec3 horizon = aHorizon;
    horizon.y += sin(horizon.x * 0.9 + uTime * 0.55) * 0.22 + cos(horizon.z * 1.3 + uTime * 0.4) * 0.18;
    vec3 net = aNet + vec3(0.0, sin(uTime * 0.8 + aSeed * 40.0) * 0.025, 0.0);
    vec3 p = mix(globe, net, stagger(clamp(uShape, 0.0, 1.0)));
    p = mix(p, horizon, stagger(clamp(uShape - 1.0, 0.0, 1.0)));
    vec3 scatter = p * (2.6 + aSeed * 2.0) + vec3(sin(aSeed * 91.0), cos(aSeed * 57.0), sin(aSeed * 23.0)) * 3.0;
    p = mix(scatter, p, uIntro);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.55 + aSeed * 0.9) * (9.0 / -mv.z);
    vSeed = aSeed;
    vDepth = smoothstep(-13.0, -6.0, mv.z);
  }
`;

const pointFragment = /* glsl */ `
  uniform vec3 uBase, uSignal;
  uniform float uDim;
  varying float vSeed, vDepth;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float lit = step(0.94, vSeed);
    vec3 color = mix(uBase, uSignal, lit);
    float alpha = smoothstep(0.5, 0.05, d) * (0.22 + 0.78 * vDepth) * uDim;
    gl_FragColor = vec4(color, alpha * (0.75 + lit * 0.25));
  }
`;

const lineVertex = /* glsl */ `
  ${common}
  attribute float aT;
  uniform float uGlobeFrame;
  varying float vT;
  void main() {
    vec3 p = uGlobeFrame > 0.5 ? spinGlobe(position) : position;
    vT = aT;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

// aT runs 0..1 along a line; uPulse > 0 sends a bright head travelling along it.
const lineFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity, uPulse, uTime;
  varying float vT;
  void main() {
    float alpha = uOpacity;
    if (uPulse > 0.5) {
      float phase = floor(vT) * 0.173;
      float head = fract(uTime * 0.22 + phase) * 1.5;
      float behind = head - fract(vT);
      alpha *= 0.14 + (behind > 0.0 ? max(0.0, 1.0 - behind * 3.2) : 0.0);
    }
    gl_FragColor = vec4(uColor, alpha);
  }
`;

export type FieldColors = { base: string; signal: string; line: string };

export function buildField(count: number, colors: FieldColors) {
  const random = seeded(11);
  const globe = new Float32Array(count * 3);
  const net = new Float32Array(count * 3);
  const horizon = new Float32Array(count * 3);
  const seeds = new Float32Array(count);

  // Neural network: node centres per layer.
  const layers = LAYERS.map((n, l) =>
    Array.from(
      { length: n },
      (_, i) =>
        new THREE.Vector3(
          (l - 2) * 1.55,
          (i - (n - 1) / 2) * 0.62,
          Math.sin(i * 2.1 + l) * 0.35,
        ),
    ),
  );
  const nodes = layers.flat();
  const columns = Math.ceil(Math.sqrt(count * 2.2));
  const rows = Math.ceil(count / columns);

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const ring = Math.sqrt(1 - y * y);
    const angle = i * 2.399963;
    globe.set([Math.cos(angle) * ring * RADIUS, y * RADIUS, Math.sin(angle) * ring * RADIUS], i * 3);

    const node = nodes[i % nodes.length];
    const r = Math.pow(random(), 2) * 0.17;
    const a = random() * Math.PI * 2;
    const b = Math.acos(2 * random() - 1);
    net.set(
      [node.x + r * Math.sin(b) * Math.cos(a), node.y + r * Math.sin(b) * Math.sin(a), node.z + r * Math.cos(b)],
      i * 3,
    );

    horizon.set(
      [
        ((i % columns) / columns - 0.5) * 22,
        -2.4,
        (Math.floor(i / columns) / rows - 0.72) * 13,
      ],
      i * 3,
    );
    seeds[i] = random();
  }

  const shared = {
    uTime: { value: 0 },
    uShape: { value: 0 },
    uIntro: { value: 0 },
    uSpin: { value: GLOBE_SPIN },
    uTilt: { value: GLOBE_TILT },
  };
  const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };

  const points = new THREE.BufferGeometry();
  points.setAttribute("position", new THREE.BufferAttribute(globe, 3));
  points.setAttribute("aNet", new THREE.BufferAttribute(net, 3));
  points.setAttribute("aHorizon", new THREE.BufferAttribute(horizon, 3));
  points.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
  const pointMaterial = new THREE.ShaderMaterial({
    ...additive,
    vertexShader: pointVertex,
    fragmentShader: pointFragment,
    uniforms: {
      ...shared,
      uSize: { value: 3 },
      uDim: { value: 1 },
      uBase: { value: new THREE.Color(colors.base) },
      uSignal: { value: new THREE.Color(colors.signal) },
    },
  });

  function lines(vertices: number[], ts: number[], color: string, globeFrame: boolean, pulse: boolean) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    geometry.setAttribute("aT", new THREE.Float32BufferAttribute(ts, 1));
    const material = new THREE.ShaderMaterial({
      ...additive,
      vertexShader: lineVertex,
      fragmentShader: lineFragment,
      uniforms: {
        ...shared,
        uGlobeFrame: { value: globeFrame ? 1 : 0 },
        uPulse: { value: pulse ? 1 : 0 },
        uOpacity: { value: 0 },
        uColor: { value: new THREE.Color(color) },
      },
    });
    const object = new THREE.LineSegments(geometry, material);
    object.frustumCulled = false;
    return object;
  }

  // Globe mesh: join each sampled point to a near neighbour.
  const mesh: number[] = [];
  const anchors = Array.from({ length: 190 }, (_, i) => {
    const y = 1 - (i / 189) * 2;
    const ring = Math.sqrt(1 - y * y);
    return new THREE.Vector3(Math.cos(i * 2.399963) * ring, y, Math.sin(i * 2.399963) * ring).multiplyScalar(RADIUS);
  });
  for (const a of anchors) {
    const near = anchors
      .filter((b) => b !== a)
      .sort((b, c) => a.distanceToSquared(b) - a.distanceToSquared(c))
      .slice(0, 3);
    for (const b of near) mesh.push(a.x, a.y, a.z, b.x, b.y, b.z);
  }

  // Signals: arcs from Islamabad. The integer part of aT offsets each arc's timing.
  const arcs: number[] = [];
  const arcT: number[] = [];
  const from = onSphere(...HOME);
  MARKETS.forEach((market, index) => {
    const to = onSphere(...market);
    const angle = from.angleTo(to);
    const at = (t: number) =>
      new THREE.Vector3()
        .addScaledVector(from, Math.sin((1 - t) * angle) / Math.sin(angle))
        .addScaledVector(to, Math.sin(t * angle) / Math.sin(angle))
        .multiplyScalar(1 + Math.sin(Math.PI * t) * (0.08 + angle * 0.1));
    for (let s = 0; s < 64; s++) {
      for (const t of [s / 64, (s + 1) / 64]) {
        const v = at(t);
        arcs.push(v.x, v.y, v.z);
        arcT.push(index + t * 0.999);
      }
    }
  });

  const synapses: number[] = [];
  const synapseT: number[] = [];
  let edge = 0;
  for (let l = 0; l < layers.length - 1; l++) {
    for (const a of layers[l]) {
      for (const b of layers[l + 1]) {
        synapses.push(a.x, a.y, a.z, b.x, b.y, b.z);
        synapseT.push(edge, edge + 0.999);
        edge++;
      }
    }
  }

  const globeLines = lines(mesh, new Array(mesh.length / 3).fill(0), colors.line, true, false);
  const arcLines = lines(arcs, arcT, colors.signal, true, true);
  const netLines = lines(synapses, synapseT, colors.signal, false, true);

  // Home marker.
  const marker = new THREE.BufferGeometry().setFromPoints([from.clone().multiplyScalar(1.005)]);
  marker.setAttribute("aNet", marker.getAttribute("position"));
  marker.setAttribute("aHorizon", marker.getAttribute("position"));
  marker.setAttribute("aSeed", new THREE.Float32BufferAttribute([0.99], 1));
  const markerMaterial = pointMaterial.clone();
  Object.assign(markerMaterial.uniforms, shared);
  markerMaterial.uniforms.uSize.value = 14;

  const group = new THREE.Group();
  const cloud = new THREE.Points(points, pointMaterial);
  const home = new THREE.Points(marker, markerMaterial);
  cloud.frustumCulled = false;
  home.frustumCulled = false;
  group.add(globeLines, netLines, arcLines, cloud, home);

  return {
    group,
    uniforms: shared,
    size: pointMaterial.uniforms.uSize,
    /** Fade each formation's lines with how close the field is to that formation. */
    setWeights(shape: number, intro: number, dim: number) {
      const globeWeight = Math.max(0, 1 - Math.abs(shape) * 2.2);
      const netWeight = Math.max(0, 1 - Math.abs(shape - 1) * 2.2);
      const seen = intro * intro * dim;
      pointMaterial.uniforms.uDim.value = dim;
      markerMaterial.uniforms.uDim.value = globeWeight * seen;
      globeLines.material.uniforms.uOpacity.value = 0.42 * globeWeight * seen;
      arcLines.material.uniforms.uOpacity.value = globeWeight * seen;
      netLines.material.uniforms.uOpacity.value = 0.5 * netWeight * seen;
    },
    dispose() {
      group.traverse((object) => {
        if (object instanceof THREE.Points || object instanceof THREE.LineSegments) {
          object.geometry.dispose();
          (object.material as THREE.Material).dispose();
        }
      });
    },
  };
}
