/**
 * The "Setting course" flight in real 3D: a rocket leaves the dark, banks past a drifting rock field and closes on
 * Planet Python. Everything is built in code (primitives, canvas textures, one small shader), no model or image files.
 *
 *   const flight = createFlight3D(canvas, { duration: 7.5, calm: false });
 *   flight.resize(); flight.dispose();
 *
 * `calm` (reduced motion) paints one still frame and never starts a loop.
 * Time runs from the moment this is called, so the first frame is t = 0.
 */
import * as THREE from "three";

const TEAL = 0x5eead4;
const STILL = 0.5; // where in the flight the reduced-motion still is taken

function rng(seed) {
  let s = seed >>> 0;
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
}
const smooth = (t) => t * t * (3 - 2 * t);
const smoother = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const clamp01 = (v) => Math.min(1, Math.max(0, v));

function glowTexture(inner, outer) {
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
function haloTexture() {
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
function planetTexture(seed) {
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

function cloudTexture(seed) {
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

const ATMOSPHERE = {
  vertex: `varying vec3 vN; varying vec3 vV;
    void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
  fragment: `varying vec3 vN; varying vec3 vV; uniform vec3 uColor; uniform float uPower; uniform float uStrength;
    void main(){ float f = pow(1.0 - abs(dot(vN, vV)), uPower); gl_FragColor = vec4(uColor, 1.0) * f * uStrength; }`,
};

function buildRocket() {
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

  rocket.userData = { flame, outer, inner, glow };
  rocket.scale.setScalar(0.9);
  return rocket;
}

function buildRocks(curve, r) {
  const rocks = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: 0x3a5058, roughness: 0.95, metalness: 0.05, flatShading: true });
  for (let i = 0; i < 22; i++) {
    const geo = new THREE.IcosahedronGeometry(1, 1);
    const p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const f = 0.72 + r() * 0.5;
      p.setXYZ(k, p.getX(k) * f, p.getY(k) * f * 0.85, p.getZ(k) * f);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat);
    const u = 0.22 + (i / 22) * 0.62;
    const at = curve.getPoint(u);
    const a = r() * Math.PI * 2;
    const dist = 11 + r() * 24;
    m.position.set(at.x + Math.cos(a) * dist, at.y + Math.sin(a) * dist * 0.6, at.z - 4 - r() * 6);
    m.scale.setScalar(0.6 + r() * r() * 2.8);
    m.rotation.set(r() * 6, r() * 6, r() * 6);
    m.userData.spin = new THREE.Vector3((r() - 0.5) * 0.5, (r() - 0.5) * 0.5, (r() - 0.5) * 0.5);
    rocks.add(m);
  }
  return rocks;
}

export function createFlight3D(canvas, { duration = 7.5, calm = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setClearColor(0x050a14, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 2400);
  const r = rng(7);

  scene.add(new THREE.HemisphereLight(0x7fe9dc, 0x0a1428, 0.3));
  const sun = new THREE.DirectionalLight(0xfff1de, 3.4);
  sun.position.set(-95, 38, 15);
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x5eead4, 0.9);
  rim.position.set(80, -20, -40);
  scene.add(rim);

  // stars, a nebula wash and drifting dust that gives the speed away
  const starPos = new Float32Array(2400 * 3);
  const starCol = new Float32Array(2400 * 3);
  for (let i = 0; i < 2400; i++) {
    const u = r() * 2 - 1;
    const a = r() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    const d = 900 + r() * 200;
    starPos.set([Math.cos(a) * s * d, u * d, Math.sin(a) * s * d], i * 3);
    const b = 0.5 + r() * r() * 0.8;
    starCol.set([b * 0.85, b, b], i * 3);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute("color", new THREE.BufferAttribute(starCol, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ size: 1.9, sizeAttenuation: false, vertexColors: true, depthWrite: false }));
  scene.add(stars);

  const neb = glowTexture("rgba(94,234,212,0.55)", "rgba(40,110,150,0.25)");
  const nebula = new THREE.Group();
  [[-260, 120, -800, 900, 0.5], [380, -90, -900, 1100, 0.42], [40, 260, -950, 800, 0.35], [-520, -180, -600, 760, 0.3], [560, 220, -500, 640, 0.28]].forEach(([x, y, z, s, o]) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: neb, color: z < -850 ? 0x6a7bff : 0x3fe0cc, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false }));
    sp.position.set(x, y, z);
    sp.scale.set(s, s * 0.7, 1);
    nebula.add(sp);
  });
  scene.add(nebula);

  const dustN = 700;
  const dustPos = new Float32Array(dustN * 3);
  for (let i = 0; i < dustN; i++) dustPos.set([(r() - 0.5) * 70, (r() - 0.5) * 40, 20 - r() * 170], i * 3);
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  scene.add(new THREE.Points(dustGeo, new THREE.PointsMaterial({ size: 1.4, sizeAttenuation: false, color: 0xbfeee8, transparent: true, opacity: 0.55, depthWrite: false })));

  // the planet
  const PLANET_R = 24;
  const planet = new THREE.Group();
  planet.position.set(30, -9, -168);
  const skin = planetTexture(3);
  const surface = new THREE.Mesh(new THREE.SphereGeometry(PLANET_R, 96, 64), new THREE.MeshStandardMaterial({ map: skin, roughness: 0.92, metalness: 0 }));
  surface.rotation.z = 0.22;
  const clouds = new THREE.Mesh(new THREE.SphereGeometry(PLANET_R * 1.012, 96, 64), new THREE.MeshStandardMaterial({ map: cloudTexture(5), transparent: true, opacity: 0.6, roughness: 1, depthWrite: false }));
  clouds.rotation.z = 0.22;
  const shell = (radius, side, power, strength) =>
    new THREE.Mesh(
      new THREE.SphereGeometry(PLANET_R * radius, 64, 48),
      new THREE.ShaderMaterial({ vertexShader: ATMOSPHERE.vertex, fragmentShader: ATMOSPHERE.fragment, uniforms: { uColor: { value: new THREE.Color(0x4ee6d2) }, uPower: { value: power }, uStrength: { value: strength } }, transparent: true, blending: THREE.AdditiveBlending, side, depthWrite: false }),
    );
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTexture(), transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
  halo.scale.setScalar(PLANET_R * 2 * 1.5);
  planet.add(surface, clouds, halo, shell(1.03, THREE.FrontSide, 3.0, 0.8));
  scene.add(planet);

  // the route and what is on it
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(-2, -1, 12), new THREE.Vector3(3, 0.5, -30), new THREE.Vector3(12, -2.5, -78), new THREE.Vector3(21, -4, -122)], false, "catmullrom", 0.5);
  const rocks = buildRocks(curve, r);
  scene.add(rocks);
  const rocket = buildRocket();
  scene.add(rocket);

  // exhaust trail, recycled
  const TRAIL = 110;
  const trailPos = new Float32Array(TRAIL * 3).fill(9999);
  const trailCol = new Float32Array(TRAIL * 3);
  const trailAge = new Float32Array(TRAIL).fill(99);
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute("position", new THREE.BufferAttribute(trailPos, 3));
  trailGeo.setAttribute("color", new THREE.BufferAttribute(trailCol, 3));
  const trail = new THREE.Points(trailGeo, new THREE.PointsMaterial({ size: 3.2, sizeAttenuation: true, vertexColors: true, map: glowTexture("rgba(255,255,255,1)", "rgba(255,255,255,0.4)"), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  trail.frustumCulled = false;
  scene.add(trail);
  let trailHead = 0;

  const tmp = new THREE.Vector3();
  const fwd = new THREE.Vector3();
  const side = new THREE.Vector3();
  const upV = new THREE.Vector3(0, 1, 0);
  const look = new THREE.Vector3();
  const q = new THREE.Quaternion();
  const m4 = new THREE.Matrix4();
  const nozzleWorld = new THREE.Vector3();

  let lastT = 0;
  function frame(t, dt) {
    const p = clamp01(t / duration);
    const u = smoother(clamp01(p * 1.04));
    const pos = curve.getPoint(u);
    curve.getTangent(Math.min(u, 0.999), fwd).normalize();
    side.crossVectors(fwd, upV).normalize();

    rocket.position.copy(pos);
    m4.lookAt(tmp.set(0, 0, 0), fwd, upV);
    q.setFromRotationMatrix(m4);
    rocket.quaternion.copy(q);
    rocket.rotateZ(Math.sin(p * 5.2) * 0.2); // a lazy bank on the S-bend
    const flick = 0.9 + Math.sin(t * 61) * 0.06 + Math.sin(t * 23) * 0.05;
    const { flame, outer, inner, glow } = rocket.userData;
    flame.scale.set(1, flick * (0.85 + 0.35 * (1 - p)), 1);
    outer.material.opacity = 0.36 + 0.08 * Math.sin(t * 47);
    glow.scale.setScalar(3.3 + Math.sin(t * 37) * 0.3);
    inner.scale.y = 0.95 + Math.sin(t * 71) * 0.08;

    // chase camera: low and behind, drifting wide as the planet fills the frame
    const wide = smooth(clamp01((p - 0.55) / 0.45));
    const tall = camera.aspect < 1; // a phone held upright: keep the rocket near the middle and open the lens up
    camera.position
      .copy(pos)
      .addScaledVector(fwd, -(8.5 + wide * 7))
      .addScaledVector(side, (3.2 - 7.5 * wide + Math.sin(p * 3) * 0.6) * (tall ? 0.3 : 1))
      .addScaledVector(upV, 2.4 + wide * 3.2);
    if (!calm) {
      const sh = 0.05 * (1 - p);
      camera.position.x += Math.sin(t * 43) * sh;
      camera.position.y += Math.sin(t * 37 + 1) * sh;
    }
    look.copy(pos).addScaledVector(fwd, 12);
    look.lerp(planet.position, 0.12 + 0.5 * wide * wide);
    camera.lookAt(look);
    camera.fov = (68 - 20 * smooth(p) + (p < 0.12 ? (1 - p / 0.12) * 8 : 0)) * (tall ? 1.3 : 1);
    camera.updateProjectionMatrix();

    surface.rotation.y += dt * 0.035;
    clouds.rotation.y += dt * 0.05;
    nebula.position.copy(camera.position);
    stars.position.copy(camera.position);
    rocks.children.forEach((m) => {
      m.rotation.x += m.userData.spin.x * dt;
      m.rotation.y += m.userData.spin.y * dt;
      m.rotation.z += m.userData.spin.z * dt;
    });

    // trail: drop a puff at the nozzle every frame, fade by age
    if (!calm) {
      rocket.updateMatrixWorld(true);
      nozzleWorld.set(0, -2.7, 0);
      rocket.userData.flame.parent.localToWorld(nozzleWorld);
      trailAge[trailHead] = 0;
      trailPos.set([nozzleWorld.x + (Math.random() - 0.5) * 0.15, nozzleWorld.y + (Math.random() - 0.5) * 0.15, nozzleWorld.z], trailHead * 3);
      trailHead = (trailHead + 1) % TRAIL;
    }
    for (let i = 0; i < TRAIL; i++) {
      trailAge[i] += dt;
      const k = clamp01(1 - trailAge[i] / 0.9);
      const a = k * k * 0.75;
      trailCol.set([0.37 * a, 0.92 * a, 0.83 * a], i * 3);
    }
    trailGeo.attributes.position.needsUpdate = true;
    trailGeo.attributes.color.needsUpdate = true;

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
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => { resize(); if (calm) frame(duration * STILL, 0); }) : null;
  ro?.observe(canvas.parentElement || canvas);

  let raf = 0;
  let dead = false;
  const t0 = performance.now();
  if (calm) {
    frame(duration * STILL, 0);
  } else {
    const loop = (now) => {
      if (dead) return;
      const t = Math.min(duration + 1, (now - t0) / 1000);
      const dt = Math.min(0.05, Math.max(0, t - lastT));
      lastT = t;
      frame(t, dt);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
  }

  function dispose() {
    dead = true;
    cancelAnimationFrame(raf);
    ro?.disconnect();
    scene.traverse((o) => {
      o.geometry?.dispose?.();
      const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      ms.forEach((mt) => {
        for (const k in mt) if (mt[k]?.isTexture) mt[k].dispose();
        mt.dispose();
      });
    });
    skin.dispose();
    renderer.dispose();
  }

  return { resize, dispose, frame };
}
