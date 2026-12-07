/**
 * Shared three.js pieces for the code-made 3D scenes (the flight, the landing): seeded random, easing, canvas-drawn textures,
 * a fresnel shader and the rocket itself. No model or image files; everything is built here.
 */
import * as THREE from "three";

export const TEAL = 0x5eead4;

export function rng(seed) {
  let s = seed >>> 0;
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
}
export const smooth = (t) => t * t * (3 - 2 * t);
export const smoother = (t) => t * t * t * (t * (t * 6 - 15) + 10);
export const clamp01 = (v) => Math.min(1, Math.max(0, v));

export function glowTexture(inner, outer) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.35, outer);
  grad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** A soft atmosphere glow for behind the planet: the planet's own edge sits at 1/1.5 of the sprite radius. */
export function haloTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, "rgba(94,234,212,0.7)");
  grad.addColorStop(0.64, "rgba(94,234,212,0.62)");
  grad.addColorStop(0.72, "rgba(70,200,190,0.28)");
  grad.addColorStop(0.86, "rgba(50,150,170,0.08)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** The planet's skin: deep teal ocean with emerald land blobs, wrapped so there is no seam. */
export function planetTexture(seed) {
  const r = rng(seed);
  const c = document.createElement("canvas");
  c.width = 2048;
  c.height = 1024;
  const g = c.getContext("2d");
  const sea = g.createLinearGradient(0, 0, 0, 1024);
  sea.addColorStop(0, "#0a3340");
  sea.addColorStop(0.5, "#0f4d58");
  sea.addColorStop(1, "#0a3340");
  g.fillStyle = sea;
  g.fillRect(0, 0, 2048, 1024);
  const blob = (x, y, rad, col, a) => {
    for (const dx of [-2048, 0, 2048]) {
      const grad = g.createRadialGradient(x + dx, y, 0, x + dx, y, rad);
      grad.addColorStop(0, col.replace("A", a));
      grad.addColorStop(0.7, col.replace("A", a * 0.6));
      grad.addColorStop(1, col.replace("A", 0));
      g.fillStyle = grad;
      g.beginPath();
      g.ellipse(x + dx, y, rad, rad * (0.55 + r() * 0.5), r() * Math.PI, 0, Math.PI * 2);
      g.fill();
    }
  };
  for (let i = 0; i < 80; i++) blob(r() * 2048, 120 + r() * 784, 90 + r() * 220, "rgba(30,118,78,A)", 0.85);
  for (let i = 0; i < 260; i++) blob(r() * 2048, 80 + r() * 864, 20 + r() * 80, "rgba(70,170,110,A)", 0.55);
  for (let i = 0; i < 380; i++) blob(r() * 2048, 80 + r() * 864, 6 + r() * 26, "rgba(150,235,170,A)", 0.55);
  for (let i = 0; i < 260; i++) blob(r() * 2048, 80 + r() * 864, 8 + r() * 44, "rgba(6,46,42,A)", 0.6);
  for (let i = 0; i < 160; i++) blob(r() * 2048, r() * 1024, 6 + r() * 30, "rgba(94,234,212,A)", 0.4);
  // polar haze
  const pole = g.createLinearGradient(0, 0, 0, 1024);
  pole.addColorStop(0, "rgba(200,245,240,0.5)");
  pole.addColorStop(0.08, "rgba(200,245,240,0)");
  pole.addColorStop(0.92, "rgba(200,245,240,0)");
  pole.addColorStop(1, "rgba(200,245,240,0.5)");
  g.fillStyle = pole;
  g.fillRect(0, 0, 2048, 1024);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function cloudTexture(seed) {
  const r = rng(seed);
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const g = c.getContext("2d");
  for (let i = 0; i < 110; i++) {
    const x = r() * 1024;
    const y = 60 + r() * 392;
    const rad = 10 + r() * 34;
    for (const dx of [-1024, 0, 1024]) {
      const grad = g.createRadialGradient(x + dx, y, 0, x + dx, y, rad);
      grad.addColorStop(0, "rgba(235,255,250,0.42)");
      grad.addColorStop(1, "rgba(235,255,250,0)");
      g.fillStyle = grad;
      g.beginPath();
      g.ellipse(x + dx, y, rad * 1.7, rad * 0.55, 0, 0, Math.PI * 2);
      g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export const ATMOSPHERE = {
  vertex: `varying vec3 vN; varying vec3 vV;
    void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
  fragment: `varying vec3 vN; varying vec3 vV; uniform vec3 uColor; uniform float uPower; uniform float uStrength;
    void main(){ float f = pow(1.0 - abs(dot(vN, vV)), uPower); gl_FragColor = vec4(uColor, 1.0) * f * uStrength; }`,
};

export function buildRocket() {
  const rocket = new THREE.Group();
  const body = new THREE.Group();
  body.rotation.x = -Math.PI / 2; // local +Y becomes forward (-Z)
  rocket.add(body);

  const hullMat = new THREE.MeshStandardMaterial({ color: 0xe9f3f6, metalness: 0.35, roughness: 0.38 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x1b6f6a, metalness: 0.4, roughness: 0.4, emissive: 0x0b4f4a, emissiveIntensity: 0.6 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1a2430, metalness: 0.6, roughness: 0.5 });

  const profile = [[0, 3.4], [0.22, 3.15], [0.5, 2.65], [0.72, 1.95], [0.82, 1.2], [0.84, 0.5], [0.84, -1.6], [0.72, -1.95], [0.55, -2.05], [0, -2.05]].map(([x, y]) => new THREE.Vector2(x, y));
  body.add(new THREE.Mesh(new THREE.LatheGeometry(profile, 40), hullMat));

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), trimMat);
  nose.position.y = 3.15;
  nose.scale.y = 1.5;
  body.add(nose);
  for (const y of [0.15, -0.95]) {
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.855, 0.855, 0.16, 40, 1, true), trimMat);
    band.position.y = y;
    body.add(band);
  }
  const win = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 14), new THREE.MeshStandardMaterial({ color: 0x7ff3e4, emissive: 0x2cc5b3, emissiveIntensity: 1.1, metalness: 0.1, roughness: 0.1 }));
  win.position.set(0, 1.45, 0.66);
  win.scale.set(1, 1.15, 0.45);
  body.add(win);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.045, 10, 28), darkMat);
  ring.position.copy(win.position);
  ring.scale.set(1, 1.15, 1);
  body.add(ring);

  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(1.25, -0.9);
  finShape.lineTo(1.25, -1.9);
  finShape.lineTo(0, -1.35);
  finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.07, bevelEnabled: false });
  finGeo.translate(0, 0, -0.035);
  for (let i = 0; i < 3; i++) {
    const pivot = new THREE.Group();
    pivot.rotation.y = (i * Math.PI * 2) / 3;
    const fin = new THREE.Mesh(finGeo, trimMat);
    fin.position.set(0.7, -0.35, 0);
    fin.rotation.y = Math.PI / 2;
    pivot.add(fin);
    body.add(pivot);
  }
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.6, 0.45, 24, 1, true), darkMat);
  nozzle.position.y = -2.25;
  body.add(nozzle);

  // landing legs: folded away (hidden) until a scene deploys them; each is a strut and a foot pad, hinged at the hull
  const legs = new THREE.Group();
  legs.visible = false;
  const strutGeo = new THREE.CylinderGeometry(0.06, 0.09, 2.3, 8);
  strutGeo.translate(0, -1.15, 0); // hinge at the top end
  const footGeo = new THREE.CylinderGeometry(0.42, 0.5, 0.1, 16);
  const legPivots = [];
  for (let i = 0; i < 3; i++) {
    const pivot = new THREE.Group();
    pivot.rotation.y = (i * Math.PI * 2) / 3 + Math.PI / 3;
    const hinge = new THREE.Group();
    hinge.position.set(0.62, -1.35, 0);
    const strut = new THREE.Mesh(strutGeo, darkMat);
    const foot = new THREE.Mesh(footGeo, trimMat);
    foot.position.y = -2.32;
    hinge.add(strut, foot);
    pivot.add(hinge);
    legs.add(pivot);
    legPivots.push(hinge);
  }
  body.add(legs);

  // exhaust: two nested additive cones plus a soft glow, all flickered by the caller
  const flame = new THREE.Group();
  flame.position.y = -2.45;
  const outer = new THREE.Mesh(new THREE.ConeGeometry(0.46, 2.6, 20, 1, true), new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false }));
  outer.rotation.x = Math.PI;
  outer.position.y = -1.3;
  const inner = new THREE.Mesh(new THREE.ConeGeometry(0.26, 1.6, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xeafffb, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
  inner.rotation.x = Math.PI;
  inner.position.y = -0.8;
  flame.add(outer, inner);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture("rgba(220,255,250,1)", "rgba(94,234,212,0.55)"), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  glow.scale.set(3.4, 3.4, 1);
  glow.position.y = -0.2;
  flame.add(glow);
  body.add(flame);

  rocket.userData = { flame, outer, inner, glow, legs, legPivots };
  rocket.scale.setScalar(0.9);
  return rocket;
}

