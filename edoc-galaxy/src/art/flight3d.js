/**
 * The "Setting course" flight in real 3D: a rocket leaves the dark, banks past a drifting rock field and closes on
 * Planet Python. Everything is built in code (primitives, canvas textures, one small shader), no model or image files.
 *
 *   const flight = createFlight3D(canvas, { duration: 7.5, soft: false });
 *   flight.resize(); flight.dispose();
 *
 * `soft` (reduced motion is on) keeps the flight but drops the camera shake.
 * Time runs from the moment this is called, so the first frame is t = 0.
 */
import * as THREE from "three";
import { TEAL, rng, smooth, smoother, clamp01, glowTexture, planetTexture, cloudTexture, haloTexture, ATMOSPHERE, buildRocket } from "./space3d";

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

export function createFlight3D(canvas, { duration = 7.5, soft = false } = {}) {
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
    if (!soft) {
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
    {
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
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => { resize(); }) : null;
  ro?.observe(canvas.parentElement || canvas);

  let raf = 0;
  let dead = false;
  const t0 = performance.now();
  const loop = (now) => {
    if (dead) return;
    const t = Math.min(duration + 1, (now - t0) / 1000);
    const dt = Math.min(0.05, Math.max(0, t - lastT));
    lastT = t;
    frame(t, dt);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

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
