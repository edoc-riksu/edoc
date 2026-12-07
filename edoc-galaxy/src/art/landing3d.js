/**
 * The landing in real 3D: the rocket drops out of space into Planet Python's atmosphere, burns through a cloud deck,
 * comes down over a dusk plain of crystal spires and sets down on a pad. Everything is built in code (primitives,
 * canvas textures, a few small shaders); no model, image or video files.
 *
 *   const landing = createLanding3D(canvas, { severity: 0, duration: 9, touchdown: 0.8, soft: false, onReady });
 *   landing.resize(); landing.dispose();
 *
 * severity: 0 smooth touchdown, 1 rough (skid, sparks, thin smoke), 2 crash (furrow, fire, black smoke).
 * `soft` (reduced motion is on) keeps the descent but drops camera shake and flashes.
 * `touchdown` is when the ship meets the ground, as a share of `duration`.
 * `progress` (0..1) holds the scene at one moment, for review.
 *
 * The ground, sky and spires come from buildWorld(), which the surface scene reuses so the two screens match.
 */
import * as THREE from "three";
import { fbm } from "./rng";
import { TEAL, rng, smooth, clamp01, glowTexture, planetTexture, cloudTexture, ATMOSPHERE, buildRocket } from "./space3d";

const SPHERE_R = 2400; // the planet under the pad, big enough that the horizon curves a little from orbit
export const SHIP_SCALE = 2.1;
export const FOOT = 3.44 * SHIP_SCALE; // how far below the ship's centre the foot pads sit when the legs are out
const lerp = (a, b, t) => a + (b - a) * t;
const ease3 = (t) => 1 - Math.pow(1 - clamp01(t), 3);

/* ---------- a small particle system with per-particle size and colour ---------- */
export class Particles {
  constructor(max, { additive = false, gravity = 0, drag = 0 } = {}) {
    this.max = max;
    this.gravity = gravity;
    this.drag = drag;
    this.n = 0;
    this.head = 0;
    this.pos = new Float32Array(max * 3).fill(9999);
    this.vel = new Float32Array(max * 3);
    this.col = new Float32Array(max * 4);
    this.size = new Float32Array(max);
    this.age = new Float32Array(max).fill(99);
    this.life = new Float32Array(max).fill(1);
    this.grow = new Float32Array(max);
    this.base = new Float32Array(max * 4);
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3));
    this.geo.setAttribute("aColor", new THREE.BufferAttribute(this.col, 4));
    this.geo.setAttribute("aSize", new THREE.BufferAttribute(this.size, 1));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 600 } },
      vertexShader: `attribute vec4 aColor; attribute float aSize; uniform float uScale; varying vec4 vC;
        void main(){ vC = aColor; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = clamp(aSize * uScale / max(0.1, -mv.z), 0.0, 900.0); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec4 vC; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d) * vC.a; if (a < 0.003) discard; gl_FragColor = vec4(vC.rgb * (${additive ? "a" : "1.0"}), a); }`,
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
  }
  spawn(x, y, z, vx, vy, vz, life, size, grow, r, g, b, a) {
    const i = this.head;
    this.head = (this.head + 1) % this.max;
    this.pos.set([x, y, z], i * 3);
    this.vel.set([vx, vy, vz], i * 3);
    this.age[i] = 0;
    this.life[i] = life;
    this.size[i] = size;
    this.grow[i] = grow;
    this.base.set([r, g, b, a], i * 4);
  }
  update(dt) {
    for (let i = 0; i < this.max; i++) {
      this.age[i] += dt;
      const k = this.age[i] / this.life[i];
      if (k >= 1) {
        this.col[i * 4 + 3] = 0;
        continue;
      }
      const j = i * 3;
      const damp = Math.exp(-this.drag * dt);
      this.vel[j] *= damp;
      this.vel[j + 1] = this.vel[j + 1] * damp - this.gravity * dt;
      this.vel[j + 2] *= damp;
      this.pos[j] += this.vel[j] * dt;
      this.pos[j + 1] += this.vel[j + 1] * dt;
      this.pos[j + 2] += this.vel[j + 2] * dt;
      this.size[i] += this.grow[i] * dt;
      const fade = k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85;
      this.col[i * 4] = this.base[i * 4];
      this.col[i * 4 + 1] = this.base[i * 4 + 1];
      this.col[i * 4 + 2] = this.base[i * 4 + 2];
      this.col[i * 4 + 3] = this.base[i * 4 + 3] * fade;
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aColor.needsUpdate = true;
    this.geo.attributes.aSize.needsUpdate = true;
  }
}

/* ---------- the world: sky, planet, plain, ridges, spires, a ringed neighbour ---------- */
export function buildWorld(seed = 21) {
  const r = rng(seed);
  const group = new THREE.Group();
  const disposables = [];
  const track = (o) => (disposables.push(o), o);
  const local = []; // materials of everything near the ground; they dissolve as the ship climbs, so orbit shows only the planet
  const fades = (m, base) => (m.transparent = true, m.userData.base = base, local.push(m), m);

  // sky dome: atmosphere gradient that gives way to black as `uSpace` goes to 1
  const skyMat = track(
    new THREE.ShaderMaterial({
      uniforms: {
        uSpace: { value: 1 },
        uTop: { value: new THREE.Color(0x0b2a3a) },
        uHorizon: { value: new THREE.Color(0x58a79a) },
        uSun: { value: new THREE.Vector3(0.55, 0.1, -0.83).normalize() },
      },
      vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `varying vec3 vP; uniform float uSpace; uniform vec3 uTop; uniform vec3 uHorizon; uniform vec3 uSun;
        void main(){ vec3 d = normalize(vP); float h = d.y;
          vec3 sky = mix(uHorizon, uTop, pow(clamp(h, 0.0, 1.0), 0.5));
          sky = mix(sky, uHorizon * 0.55, clamp(-h * 4.0, 0.0, 1.0));
          float s = max(dot(d, normalize(uSun)), 0.0);
          sky += vec3(1.0, 0.86, 0.6) * (pow(s, 40.0) * 0.55 + pow(s, 6.0) * 0.16);
          vec3 space = vec3(0.012, 0.022, 0.045);
          gl_FragColor = vec4(mix(sky, space, uSpace), 1.0); }`,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    }),
  );
  const sky = new THREE.Mesh(track(new THREE.SphereGeometry(3600, 32, 24)), skyMat);
  sky.renderOrder = -10;
  group.add(sky);

  // stars and a nebula wash, fading out as the sky fills with air
  const starN = 2200;
  const sp = new Float32Array(starN * 3);
  const sc = new Float32Array(starN * 3);
  for (let i = 0; i < starN; i++) {
    const u = r() * 2 - 1;
    const a = r() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    const d = 3300;
    sp.set([Math.cos(a) * s * d, u * d, Math.sin(a) * s * d], i * 3);
    const b = 0.5 + r() * r() * 0.8;
    sc.set([b * 0.85, b, b], i * 3);
  }
  const starGeo = track(new THREE.BufferGeometry());
  starGeo.setAttribute("position", new THREE.BufferAttribute(sp, 3));
  starGeo.setAttribute("color", new THREE.BufferAttribute(sc, 3));
  const starMat = track(new THREE.PointsMaterial({ size: 1.9, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, fog: false }));
  const stars = new THREE.Points(starGeo, starMat);
  stars.renderOrder = -9;
  group.add(stars);
  const nebTex = track(glowTexture("rgba(94,234,212,0.55)", "rgba(40,110,150,0.25)"));
  const nebula = new THREE.Group();
  const nebMats = [];
  [[-900, 500, -2400, 3000, 0.5], [1300, -200, -2600, 3400, 0.4], [200, 900, -2900, 2600, 0.34], [-1900, -300, -1600, 2400, 0.3]].forEach(([x, y, z, s, o]) => {
    const m = track(new THREE.SpriteMaterial({ map: nebTex, color: z < -2500 ? 0x6a7bff : 0x3fe0cc, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    m.userData = { o };
    nebMats.push(m);
    const sprite = new THREE.Sprite(m);
    sprite.position.set(x, y, z);
    sprite.scale.set(s, s * 0.7, 1);
    nebula.add(sprite);
  });
  nebula.renderOrder = -8;
  group.add(nebula);

  // the planet: a big sphere under the pad, with a thin atmosphere shell that only shows from far up
  const skin = track(planetTexture(3));
  const ground = new THREE.Mesh(track(new THREE.SphereGeometry(SPHERE_R, 160, 112)), track(new THREE.MeshStandardMaterial({ map: skin, roughness: 1, metalness: 0 })));
  ground.position.y = -SPHERE_R - 0.4;
  group.add(ground);
  const shellMat = track(
    new THREE.ShaderMaterial({ vertexShader: ATMOSPHERE.vertex, fragmentShader: ATMOSPHERE.fragment, uniforms: { uColor: { value: new THREE.Color(0x4ee6d2) }, uPower: { value: 3.4 }, uStrength: { value: 1.6 } }, transparent: true, blending: THREE.AdditiveBlending, side: THREE.BackSide, depthWrite: false, fog: false }),
  );
  const shell = new THREE.Mesh(track(new THREE.SphereGeometry(SPHERE_R * 1.045, 96, 64)), shellMat);
  shell.position.copy(ground.position);
  group.add(shell);

  // the plain around the pad: dunes, a flat landing area, and a rim that melts into the planet's own skin
  const SIZE = 760;
  const SEG = 150;
  const plainGeo = track(new THREE.PlaneGeometry(SIZE, SIZE, SEG, SEG));
  plainGeo.rotateX(-Math.PI / 2);
  const pp = plainGeo.attributes.position;
  const colors = new Float32Array(pp.count * 4);
  const base = new THREE.Color(0x27463f);
  const light = new THREE.Color(0x4b7a60);
  const dust = new THREE.Color(0x6b7f62);
  const tmp = new THREE.Color();
  for (let i = 0; i < pp.count; i++) {
    const x = pp.getX(i);
    const z = pp.getZ(i);
    const d = Math.hypot(x, z);
    const n = fbm(x * 0.012, z * 0.012, seed, 5);
    const n2 = fbm(x * 0.05, z * 0.05, seed + 9, 3);
    const flat = smoothstep(26, 90, d);
    const h = (n - 0.5) * 22 * flat + (n2 - 0.5) * 2.2 * flat;
    pp.setY(i, h - (d * d) / (2 * SPHERE_R));
    tmp.copy(base).lerp(light, clamp01((n2 - 0.35) * 1.6)).lerp(dust, clamp01((0.5 - n) * 1.3) * 0.7);
    colors.set([tmp.r, tmp.g, tmp.b, 1 - smoothstep(250, 372, d)], i * 4);
  }
  plainGeo.setAttribute("color", new THREE.BufferAttribute(colors, 4));
  plainGeo.computeVertexNormals();
  const plain = new THREE.Mesh(plainGeo, fades(track(new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, roughness: 1, metalness: 0, depthWrite: true })), 1));
  plain.position.y = 0;
  group.add(plain);

  // the landing pad: a worn disc and a teal ring that wakes up as the ship arrives
  const pad = new THREE.Mesh(track(new THREE.CircleGeometry(11, 48)), track(new THREE.MeshStandardMaterial({ color: 0x1d2d33, roughness: 0.9 })));
  pad.rotation.x = -Math.PI / 2;
  pad.position.y = 0.06;
  group.add(pad);
  const ringMat = track(new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
  const ring = new THREE.Mesh(track(new THREE.RingGeometry(9.6, 10.6, 64)), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.09;
  group.add(ring);

  // three ridges of mountains, the farthest the palest, so haze does the depth for us
  const ridges = [
    { rad: 430, amp: 70, base: 0x1a3e43, k: 2.4, s: 5 },
    { rad: 620, amp: 110, base: 0x234d52, k: 1.8, s: 11 },
    { rad: 840, amp: 150, base: 0x2f6168, k: 1.3, s: 17 },
  ];
  ridges.forEach((g) => {
    const geo = track(new THREE.CylinderGeometry(g.rad, g.rad, 1, 360, 1, true));
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const top = p.getY(i) > 0;
      const a = Math.atan2(p.getZ(i), p.getX(i));
      if (top) {
        const hgt = (0.6 * fbm(Math.cos(a) * g.k + 5, Math.sin(a) * g.k + 7, seed + g.s, 6) + 0.4 * fbm(Math.cos(a) * g.k * 5, Math.sin(a) * g.k * 5, seed + g.s * 3, 3)) * g.amp;
        p.setY(i, hgt + 6);
      } else p.setY(i, -90);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, fades(track(new THREE.MeshBasicMaterial({ color: g.base, side: THREE.DoubleSide })), 1));
    group.add(m);
  });

  // crystal spires: pointed hex prisms, hot teal inside, scattered clear of the pad
  const spireGeo = track(new THREE.ConeGeometry(1, 6, 6, 1));
  spireGeo.translate(0, 3, 0);
  const spireMat = fades(track(new THREE.MeshStandardMaterial({ color: 0x2c8a86, emissive: TEAL, emissiveIntensity: 0.85, roughness: 0.3, metalness: 0.1, flatShading: true, transparent: true, opacity: 0.94 })), 0.94);
  const glowTex = track(glowTexture("rgba(150,255,240,0.9)", "rgba(94,234,212,0.35)"));
  const spires = new THREE.Group();
  const clusters = 34;
  for (let c = 0; c < clusters; c++) {
    const ang = r() * Math.PI * 2;
    const dist = 38 + Math.pow(r(), 0.7) * 300;
    const cx = Math.cos(ang) * dist;
    const cz = Math.sin(ang) * dist;
    const cy = groundY(cx, cz, seed);
    const count = 3 + Math.floor(r() * 4);
    for (let k = 0; k < count; k++) {
      const s = 0.8 + r() * 2.4 + dist * 0.004;
      const m = new THREE.Mesh(spireGeo, spireMat);
      m.position.set(cx + (r() - 0.5) * 7, cy - 0.3, cz + (r() - 0.5) * 7);
      m.scale.set(s * 0.5, s * (1 + r() * 1.6), s * 0.5);
      m.rotation.set((r() - 0.5) * 0.3, r() * 6, (r() - 0.5) * 0.3);
      spires.add(m);
    }
    const halo = new THREE.Sprite(fades(track(new THREE.SpriteMaterial({ map: glowTex, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false })), 0.5));
    halo.position.set(cx, cy + 2.6, cz);
    halo.scale.setScalar(16 + r() * 18);
    spires.add(halo);
  }
  group.add(spires);

  // a ringed neighbour in the sky and a hazy low sun
  const neighbour = new THREE.Group();
  const nSkin = track(planetTexture(9));
  const nMesh = new THREE.Mesh(track(new THREE.SphereGeometry(110, 64, 48)), track(new THREE.MeshStandardMaterial({ map: nSkin, roughness: 0.95, fog: false })));
  neighbour.add(nMesh);
  const ringTex = track(ringTexture());
  const ringGeo = track(new THREE.RingGeometry(150, 250, 96, 1));
  const rp = ringGeo.attributes.position;
  const ruv = ringGeo.attributes.uv;
  for (let i = 0; i < rp.count; i++) ruv.setXY(i, (Math.hypot(rp.getX(i), rp.getY(i)) - 150) / 100, 0.5); // texture runs across the radius
  const nRing = new THREE.Mesh(ringGeo, track(new THREE.MeshBasicMaterial({ map: ringTex, transparent: true, side: THREE.DoubleSide, depthWrite: false, fog: false })));
  nRing.rotation.x = Math.PI / 2 - 0.34;
  nRing.rotation.z = 0.25;
  neighbour.add(nRing);
  neighbour.position.set(-980, 520, -1500);
  group.add(neighbour);
  const sunSprite = new THREE.Sprite(track(new THREE.SpriteMaterial({ map: track(glowTexture("rgba(255,244,214,1)", "rgba(255,200,130,0.5)")), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })));
  sunSprite.position.copy(skyMat.uniforms.uSun.value).multiplyScalar(3000);
  sunSprite.scale.setScalar(520);
  group.add(sunSprite);

  // a deck of cloud that the ship drops through on the way down
  const cloudTex = track(puffTexture(5));
  const clouds = new THREE.Group();
  const cloudMats = [];
  for (let i = 0; i < 46; i++) {
    const m = track(new THREE.SpriteMaterial({ map: cloudTex, color: 0xd6efe9, transparent: true, opacity: 0, depthWrite: false, fog: false }));
    m.userData.base = 0.28 + r() * 0.3;
    cloudMats.push(m);
    const s = new THREE.Sprite(m);
    const ang = r() * Math.PI * 2;
    const dist = 60 + Math.sqrt(r()) * 760;
    s.position.set(Math.cos(ang) * dist, 340 + r() * 70, Math.sin(ang) * dist);
    const w = 260 + r() * 340;
    s.scale.set(w, w * (0.34 + r() * 0.2), 1);
    clouds.add(s);
  }
  group.add(clouds);

  function update(spaceK, shellK, groundK = 1, cloudK = 0) {
    local.forEach((m) => (m.opacity = m.userData.base * groundK));
    cloudMats.forEach((m) => (m.opacity = m.userData.base * cloudK));
    skyMat.uniforms.uSpace.value = spaceK;
    starMat.opacity = clamp01(spaceK * 1.2);
    nebMats.forEach((m) => (m.opacity = m.userData.o * spaceK));
    shellMat.uniforms.uStrength.value = 1.6 * shellK;
    sunSprite.material.opacity = 1 - spaceK * 0.9;
  }

  function dispose() {
    disposables.forEach((o) => o.dispose?.());
  }

  return { group, update, ring: ringMat, pad, clouds, dispose };
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

/** The ground height at (x, z), matching the plain's own formula, so spires sit on it. */
function groundY(x, z, seed) {
  const d = Math.hypot(x, z);
  const flat = smoothstep(26, 90, d);
  const n = fbm(x * 0.012, z * 0.012, seed, 5);
  const n2 = fbm(x * 0.05, z * 0.05, seed + 9, 3);
  return (n - 0.5) * 22 * flat + (n2 - 0.5) * 2.2 * flat - (d * d) / (2 * SPHERE_R);
}

/** One soft cloud bank: a few wide puffs that fade to nothing well before the edge, so a sprite never shows its square. */
function puffTexture(seed) {
  const r = rng(seed);
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const g = c.getContext("2d");
  for (let i = 0; i < 34; i++) {
    const x = 90 + r() * 332;
    const y = 80 + r() * 96;
    const rad = 34 + r() * 62;
    const grad = g.createRadialGradient(x, y, 0, x, y, rad);
    grad.addColorStop(0, "rgba(240,255,251,0.34)");
    grad.addColorStop(0.55, "rgba(240,255,251,0.16)");
    grad.addColorStop(1, "rgba(240,255,251,0)");
    g.fillStyle = grad;
    g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  // fade every edge to nothing
  g.globalCompositeOperation = "destination-in";
  const vig = g.createRadialGradient(256, 128, 20, 256, 128, 250);
  vig.addColorStop(0, "rgba(0,0,0,1)");
  vig.addColorStop(0.62, "rgba(0,0,0,0.8)");
  vig.addColorStop(1, "rgba(0,0,0,0)");
  g.save();
  g.translate(256, 128);
  g.scale(1, 0.5);
  g.translate(-256, -128);
  g.fillStyle = vig;
  g.fillRect(0, -128, 512, 512);
  g.restore();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function ringTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 4;
  const g = c.getContext("2d");
  const grad = g.createLinearGradient(0, 0, 512, 0);
  const stops = [[0, 0], [0.04, 0.25], [0.14, 0.7], [0.22, 0.35], [0.3, 0.8], [0.42, 0.15], [0.5, 0.55], [0.64, 0.7], [0.76, 0.2], [0.9, 0.4], [1, 0]];
  stops.forEach(([p, a]) => grad.addColorStop(p, `rgba(190,238,222,${a})`));
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 4);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ---------- the descent ---------- */
export function createLanding3D(canvas, { severity = 0, duration = 9, touchdown = 0.8, soft = false, progress, onReady } = {}) {
  const sev = Math.max(0, Math.min(2, severity | 0));
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setClearColor(0x03060d, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x4f9a90, 0.0001);
  const camera = new THREE.PerspectiveCamera(55, 1, 0.5, 9000);

  scene.add(new THREE.HemisphereLight(0x8fd8ff, 0x1a2c24, 0.85));
  const key = new THREE.DirectionalLight(0xffe2b8, 2.4);
  key.position.set(-70, 50, 90);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x8ff3e4, 1.1);
  rim.position.set(80, 30, -100);
  scene.add(rim);

  const world = buildWorld(21);
  scene.add(world.group);

  // the ship
  const ship = new THREE.Group();
  const rocket = buildRocket();
  rocket.scale.setScalar(SHIP_SCALE);
  rocket.rotation.x = Math.PI / 2; // nose up
  ship.add(rocket);
  scene.add(ship);
  const { flame, outer, inner, glow, legs, legPivots } = rocket.userData;
  legs.visible = true;
  const heat = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture("rgba(255,236,200,1)", "rgba(255,150,70,0.6)"), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false }));
  heat.scale.setScalar(26);
  ship.add(heat);
  const fireMat = new THREE.SpriteMaterial({ map: glowTexture("rgba(255,240,190,1)", "rgba(255,120,40,0.7)"), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  const fire = new THREE.Sprite(fireMat);
  fire.visible = false;
  scene.add(fire);
  const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture("rgba(255,250,230,1)", "rgba(255,190,100,0.55)"), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
  flash.visible = false;
  scene.add(flash);

  // where the ship scraped along the ground (rough and crash)
  const furrowMat = new THREE.MeshBasicMaterial({ color: 0x07090a, transparent: true, opacity: 0, depthWrite: false });
  const furrow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), furrowMat);
  furrow.rotation.x = -Math.PI / 2;
  furrow.position.y = 0.12;
  furrow.visible = false;
  scene.add(furrow);

  const hot = new Particles(420, { additive: true });
  const smokeP = new Particles(260, { drag: 0.6 });
  const dustP = new Particles(240, { drag: 1.4, gravity: 1.5 });
  scene.add(dustP.points, smokeP.points, hot.points);

  const rand = rng(77);
  const sTD = touchdown * duration; // seconds at which the ship meets the ground

  function altitude(u) {
    if (sev === 2) return u < 0.7 ? 1500 * Math.pow(1 - u, 2.6) : (1500 * Math.pow(0.3, 2.6)) * (1 - (u - 0.7) / 0.3);
    if (u < 0.84) return 1500 * Math.pow(1 - u, 2.6);
    const y0 = 1500 * Math.pow(0.16, 2.6);
    const k = clamp01((u - 0.84) / 0.16);
    return sev === 1 ? y0 * (1 - k) : y0 * (1 - smooth(k));
  }

  const camPos = new THREE.Vector3();
  const camLook = new THREE.Vector3();
  const anchor = new THREE.Vector3(-34, 7, 64);
  const anchorLook = new THREE.Vector3(23, FOOT * 0.8, 0);
  const tmpA = new THREE.Vector3();
  const tmpB = new THREE.Vector3();
  let scaleU = 600;
  let slideX = 0;
  let lastTD = -1;
  let emitCarry = 0;

  function frame(t, dt) {
    const p = clamp01(t / duration);
    const u = clamp01(t / sTD);
    const after = Math.max(0, t - sTD); // seconds since touchdown
    const tall = camera.aspect < 1;

    // ---- the ship's path and attitude ----
    const alt = altitude(u);
    const sx = -80 * Math.pow(1 - u, 1.7);
    const sz = 36 * Math.pow(1 - u, 1.4);
    let tilt = 1.05 * (1 - smooth(clamp01(u / 0.52)));
    if (sev >= 1) tilt += Math.sin(t * 6.5) * 0.07 * smooth(clamp01((u - 0.4) / 0.2)) * (sev === 2 ? 1.8 : 1);
    let y = FOOT + alt;
    let x = sx;
    let z = sz;
    let legAngle = lerp(-0.12, 0.5, smooth(clamp01((u - 0.5) / 0.1)));
    let roll = sev === 2 ? Math.sin(t * 2.2) * 0.4 * smooth(clamp01((u - 0.5) / 0.3)) : 0;
    let sink = 0;
    let finalTilt = 0;

    if (after > 0) {
      const s = after;
      x = 0;
      z = 0;
      y = FOOT;
      if (sev === 0) {
        tilt = 0;
        legAngle = 0.5 + 0.03 * Math.sin(s * 10) * Math.exp(-s * 4); // the legs settle
        y = FOOT - 0.18 * Math.exp(-s * 5) * Math.abs(Math.sin(s * 9));
      } else if (sev === 1) {
        slideX = 10 * ease3(s / 1.1);
        x = slideX;
        tilt = lerp(0.06, 0.13, ease3(s / 0.7));
        legAngle = lerp(0.5, 0.78, ease3(s / 0.3));
        y = FOOT - 0.5 * ease3(s / 0.6);
        roll = 0;
      } else {
        slideX = 15 * ease3(s / 1.4);
        x = slideX;
        finalTilt = 0.52;
        tilt = lerp(0.1, finalTilt, ease3(s / 0.5));
        legAngle = lerp(0.5, 1.2, ease3(s / 0.25));
        sink = 1.5 * ease3(s / 0.9);
        y = FOOT - sink;
        roll = lerp(roll, 0.2, ease3(s / 0.6));
      }
    }
    ship.position.set(x, y, z);
    ship.rotation.set(0, 0, 0);
    ship.rotation.z = -tilt;
    rocket.rotation.y = roll; // spin about the ship's own long axis (body rotation is applied inside)
    legPivots.forEach((h) => (h.rotation.z = legAngle));

    // ---- thrust, heat and fire ----
    const burning = u > 0.52 && after === 0;
    let thrust = u < 0.5 ? 0.45 : 0.7 + 0.55 * smooth(clamp01((u - 0.55) / 0.3));
    if (sev === 2) thrust *= u > 0.55 ? (Math.sin(t * 31) > -0.15 ? 1 : 0.1) : 1;
    if (after > 0) thrust *= sev === 0 ? Math.exp(-after * 3) : 0;
    const fl = 0.9 + Math.sin(t * 61) * 0.06 + Math.sin(t * 23) * 0.05;
    flame.scale.set(1 + thrust * 0.4, fl * (0.2 + thrust * 1.5), 1 + thrust * 0.4);
    outer.material.opacity = 0.36 + 0.08 * Math.sin(t * 47);
    glow.scale.setScalar(2.6 + thrust * 2.6 + Math.sin(t * 37) * 0.3);
    const heatK = (1 - smooth(clamp01((u - 0.1) / 0.3))) * smooth(clamp01(u / 0.05 + 0.4));
    heat.material.opacity = heatK * (0.75 + 0.2 * Math.sin(t * 29));
    heat.position.set(0, -FOOT * 0.55, 0);
    heat.scale.setScalar(26 + 4 * Math.sin(t * 13));
    heat.visible = heatK > 0.01;

    // ---- the world around it ----
    const space = clamp01((y - 700) / 600); // 0 inside the air, 1 in space
    const cloud = Math.exp(-Math.pow((y - 375) / 70, 2));
    world.update(space, clamp01((y - 380) / 900), 1 - smooth(clamp01((y - 450) / 650)), (1 - smooth(clamp01((y - 520) / 260))) * (1 - 0.55 * cloud));
    const fogDen = lerp(0.0016, 0.00008, smooth(clamp01((y - 120) / 900))) + 0.0011 * cloud;
    scene.fog.density = fogDen;
    scene.fog.color.setRGB(lerp(0.27, 0.46, cloud), lerp(0.56, 0.7, cloud), lerp(0.52, 0.68, cloud));
    scene.background = null;
    world.clouds.visible = y > 200 && y < 1000;
    world.ring.opacity = 0.25 + 0.4 * smooth(clamp01((u - 0.6) / 0.4)) + (after > 0 && sev === 0 ? 0.25 : 0);

    // ---- camera: out wide above, down alongside, then planted near the ground ----
    const sp = ship.position;
    const wideOff = tmpA.set(tall ? -30 : -78, tall ? 55 : 46, tall ? 190 : 126);
    const nearOff = tmpB.set(tall ? -30 : -44, tall ? 16 : 10, tall ? 100 : 74);
    const blendAB = smooth(clamp01((u - 0.22) / 0.34));
    camPos.copy(wideOff).lerp(nearOff, blendAB).add(sp);
    camLook.set(sp.x, sp.y - lerp(60, 4, blendAB), sp.z);
    const plant = smooth(clamp01((u - 0.6) / 0.28));
    const anchorFar = tall ? tmpA.set(-24, 12, 108) : anchor;
    camPos.lerp(anchorFar, plant);
    camLook.lerp(tall ? tmpB.set(14, FOOT, 0) : anchorLook, plant);
    // while the ship is still well off the ground, keep it in frame rather than settling on the pad view
    const hold = smooth(clamp01(alt / 110));
    camLook.y = lerp(camLook.y, Math.max(camLook.y, sp.y * 0.85), hold);
    camLook.x = lerp(camLook.x, lerp(camLook.x, sp.x, 0.7), hold);
    camPos.y = Math.max(camPos.y, 4);
    if (!soft) {
      const entry = smooth(clamp01(u / 0.1)) * (1 - smooth(clamp01((u - 0.3) / 0.15)));
      const shake = 0.5 * entry + (after > 0 && sev > 0 ? (sev === 2 ? 2.2 : 0.9) * Math.exp(-after * 3) : 0);
      camPos.x += Math.sin(t * 43) * shake * 0.5;
      camPos.y += Math.sin(t * 37 + 1) * shake * 0.5;
    }
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    camera.fov = (lerp(58, 44, smooth(clamp01(u / 0.8))) + (u < 0.1 ? 8 * (1 - u / 0.1) : 0)) * (tall ? 1.3 : 1);
    camera.updateProjectionMatrix();
    scaleU = (renderer.domElement.height / 2) / Math.tan((camera.fov * Math.PI) / 360);
    [hot, smokeP, dustP].forEach((s) => (s.mat.uniforms.uScale.value = scaleU));

    // ---- particles ----
    // the tail of the ship in the world (it stands upright, tilted about z)
    const dTail = FOOT * 0.9;
    const bx = ship.position.x - dTail * Math.sin(tilt);
    const by = ship.position.y - dTail * Math.cos(tilt);

    emitCarry += dt * 90;
    while (emitCarry >= 1 && !(after > 0 && sev === 0 && thrust < 0.05)) {
      emitCarry -= 1;
      if (thrust > 0.05 || heatK > 0.05) {
        const spread = 0.5 + heatK * 1.8;
        hot.spawn(bx + (rand() - 0.5) * spread, by + (rand() - 0.5) * spread, ship.position.z + (rand() - 0.5) * spread, (rand() - 0.5) * 3, 3 + rand() * 6 + heatK * 22, (rand() - 0.5) * 3, 0.55 + rand() * 0.4, 2.2 + heatK * 3.5, 3, lerp(0.37, 1, heatK), lerp(0.92, 0.55, heatK), lerp(0.83, 0.25, heatK), 0.6 + heatK * 0.3);
      }
      if (sev >= 1 && u > 0.45 && after === 0 && rand() < 0.5) {
        const dark = sev === 2 ? 0.07 : 0.28;
        smokeP.spawn(ship.position.x + (rand() - 0.5) * 2, ship.position.y + rand() * 3, ship.position.z, (rand() - 0.5) * 2, 3 + rand() * 4, (rand() - 0.5) * 2, 1.6, 2.4, 3, dark, dark, dark, 0.7);
      }
      if (emitCarry > 3) emitCarry = 0;
    }

    // dust blown out by the retro burn, and a ring of it on touchdown
    if (alt < 38 && after === 0 && thrust > 0.3) {
      const k = (1 - alt / 38) * thrust;
      for (let i = 0; i < 3; i++) {
        if (rand() < k) {
          const a = rand() * Math.PI * 2;
          const v = 10 + rand() * 18 * k;
          dustP.spawn(ship.position.x + Math.cos(a) * 2, 0.4, ship.position.z + Math.sin(a) * 2, Math.cos(a) * v, 1 + rand() * 3, Math.sin(a) * v, 1.9 + rand(), 3 + rand() * 3, 7, 0.55, 0.66, 0.58, 0.45 * k + 0.15);
        }
      }
    }
    if (after > 0 && lastTD < 0) {
      lastTD = t;
      const n = sev === 0 ? 40 : sev === 1 ? 70 : 110;
      for (let i = 0; i < n; i++) {
        const a = rand() * Math.PI * 2;
        const v = (sev === 2 ? 30 : sev === 1 ? 22 : 14) * (0.4 + rand() * 0.8);
        dustP.spawn(ship.position.x + Math.cos(a) * 3, 0.5, Math.sin(a) * 3, Math.cos(a) * v, 1 + rand() * (sev === 2 ? 14 : 5), Math.sin(a) * v, 2.2 + rand() * 1.4, 4 + rand() * 4, 9, sev === 2 ? 0.34 : 0.55, sev === 2 ? 0.34 : 0.66, sev === 2 ? 0.3 : 0.58, 0.55);
      }
    }
    if (after > 0 && sev >= 1) {
      if (after < 1.2 && rand() < 0.9) {
        for (let i = 0; i < 4; i++) {
          hot.spawn(ship.position.x + (rand() - 0.2) * 5, 0.6, (rand() - 0.5) * 5, 4 + rand() * 16, 3 + rand() * 10, (rand() - 0.5) * 10, 0.5 + rand() * 0.5, 0.5, 0, 1, 0.75 + rand() * 0.2, 0.35, 0.95);
        }
      }
      if (rand() < (sev === 2 ? 0.95 : 0.4)) {
        const dark = sev === 2 ? 0.05 : 0.3;
        smokeP.spawn(ship.position.x + (rand() - 0.5) * 3, 3 + rand() * 4, (rand() - 0.5) * 3, (rand() - 0.2) * 3, (sev === 2 ? 9 : 5) + rand() * 3, (rand() - 0.5) * 2, 3.2, sev === 2 ? 5 : 3, 4.5, dark, dark, dark, sev === 2 ? 0.8 : 0.5);
      }
    }
    // the furrow and the fire that outlast the touchdown
    furrow.visible = after > 0 && sev > 0;
    if (furrow.visible) {
      const len = sev === 2 ? 15 : 10;
      const e = ease3(after / (sev === 2 ? 1.4 : 1.1));
      furrow.scale.set(Math.max(0.01, len * e + 6), sev === 2 ? 7 : 4.5, 1);
      furrow.position.x = (len * e) / 2;
      furrowMat.opacity = 0.55;
    }
    fire.visible = sev === 2 && after > 0;
    if (fire.visible) {
      const steady = soft ? 1 : 0.85 + 0.15 * Math.sin(t * 17) + 0.1 * Math.sin(t * 41);
      fireMat.opacity = steady * (0.95 - Math.min(0.35, after * 0.08));
      fire.position.set(ship.position.x - 1.6, 4.5, 1.5);
      fire.scale.setScalar((13 + (soft ? 0 : 3 * Math.sin(t * 23))) * (0.7 + 0.3 * smooth(clamp01(after / 0.6))));
      if (rand() < 0.5) hot.spawn(ship.position.x - 1.6 + (rand() - 0.5) * 3, 3 + rand() * 2, 1 + (rand() - 0.5) * 2, (rand() - 0.5) * 2, 6 + rand() * 6, (rand() - 0.5) * 2, 0.7, 2.4, 1, 1, 0.55, 0.2, 0.8);
    }
    flash.visible = sev === 2 && after > 0 && after < 0.6 && !soft;
    if (flash.visible) {
      flash.position.set(ship.position.x, 4, 2);
      flash.material.opacity = 0.8 * (1 - after / 0.6);
      flash.scale.setScalar(30 + after * 70);
    }

    hot.update(dt);
    smokeP.update(dt);
    dustP.update(dt);
    renderer.render(scene, camera);
  }

  function resize() {
    const host = canvas.parentElement;
    const w = Math.max(2, host ? host.clientWidth : canvas.clientWidth);
    const h = Math.max(2, host ? host.clientHeight : canvas.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => { resize(); if (held) frame(held, 0.016); }) : null;
  ro?.observe(canvas.parentElement || canvas);

  let raf = 0;
  let dead = false;
  let last = 0;
  let readied = false;
  const ready = () => {
    if (readied) return;
    readied = true;
    onReady?.();
  };
  const held = Number.isFinite(progress) ? clamp01(progress) * duration : 0;
  const t0 = performance.now();
  if (held) {
    frame(held, 0.016);
    ready();
  } else {
    const loop = (now) => {
      if (dead) return;
      const t = Math.min(duration + 6, (now - t0) / 1000);
      const dt = Math.min(0.05, Math.max(0, t - last));
      last = t;
      frame(t, dt);
      ready();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
  }

  function dispose() {
    dead = true;
    cancelAnimationFrame(raf);
    ro?.disconnect();
    world.dispose();
    scene.traverse((o) => {
      o.geometry?.dispose?.();
      const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      ms.forEach((mt) => {
        for (const k in mt) if (mt[k]?.isTexture) mt[k].dispose();
        mt.dispose?.();
      });
    });
    hot.geo.dispose();
    smokeP.geo.dispose();
    dustP.geo.dispose();
    renderer.dispose();
  }

  return { resize, dispose, frame };
}
