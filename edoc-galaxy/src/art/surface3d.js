/**
 * The 3D planet surface: where the landing ends. The same world, ship and light as landing3d.js, now standing still at the pad
 * with the pilot's explorer next to it, a slow breath of dust in the air and, after a rough or crash landing, smoke (and fire).
 *
 *   const surface = createSurface3D(canvas, { severity, calm, explorerUrl, onHover, onPick, onReady });
 *
 * The camera starts exactly where the landing's last frame left it and eases over to a framing that keeps the ship at the left
 * and the middle of the screen clear for the card. `calm` (reduced motion) draws that final framing once and stays still.
 * `explorerUrl` is the hangar model for the pilot's explorer (or nothing). The ship answers hover and click through onHover / onPick.
 */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { rng, smooth, clamp01, glowTexture, buildRocket } from "./space3d";
import { buildWorld, Particles, SHIP_SCALE, FOOT } from "./landing3d";

const lerp = (a, b, t) => a + (b - a) * t;
const ease3 = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const EXPLORER_H = 7.4; // world units tall; the ship is about 14 tall

/** Where the ship ends up for each landing (the same numbers the landing's last frame reaches). */
const POSE = [
  { x: 0, tilt: 0, legs: 0.5, drop: 0, roll: 0 },
  { x: 10, tilt: 0.13, legs: 0.78, drop: 0.5, roll: 0 },
  { x: 15, tilt: 0.52, legs: 1.2, drop: 1.5, roll: 0.2 },
];

function shadowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(0,0,0,0.7)");
  grad.addColorStop(0.55, "rgba(0,0,0,0.3)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createSurface3D(canvas, { severity = 0, calm = false, explorerUrl = null, onHover, onPick, onReady } = {}) {
  const sev = Math.max(0, Math.min(2, severity | 0));
  const pose = POSE[sev];
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setClearColor(0x03060d, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x4f9a90, 0.0016);
  scene.fog.color.setRGB(0.31, 0.6, 0.56);
  const camera = new THREE.PerspectiveCamera(44, 1, 0.5, 9000);

  scene.add(new THREE.HemisphereLight(0x8fd8ff, 0x1a2c24, 0.85));
  const key = new THREE.DirectionalLight(0xffe2b8, 2.4);
  key.position.set(-70, 50, 90);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x8ff3e4, 1.1);
  rim.position.set(80, 30, -100);
  scene.add(rim);

  const world = buildWorld(21);
  scene.add(world.group);
  world.update(0, 0, 1, 0);
  world.clouds.visible = false;
  world.ring.opacity = sev === 0 ? 0.55 : 0.4;

  // ---- the ship, as it came to rest ----
  const ship = new THREE.Group();
  const rocket = buildRocket();
  rocket.scale.setScalar(SHIP_SCALE);
  rocket.rotation.x = Math.PI / 2;
  ship.add(rocket);
  scene.add(ship);
  const { flame, outer, glow, legs, legPivots } = rocket.userData;
  legs.visible = true;
  legPivots.forEach((h) => (h.rotation.z = pose.legs));
  rocket.rotation.y = pose.roll;
  flame.scale.set(1, 0.16, 1);
  outer.material.opacity = 0.2;
  glow.scale.setScalar(2.2);
  ship.position.set(pose.x, FOOT - pose.drop, 0);
  ship.rotation.z = -pose.tilt;

  // a generous invisible box around the ship, so hovering it is easy
  const hit = new THREE.Mesh(new THREE.BoxGeometry(11, 17, 11), new THREE.MeshBasicMaterial({ visible: false }));
  hit.position.y = 1;
  ship.add(hit);
  // a soft light that rises when the pointer is on the ship
  const aura = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture("rgba(150,255,240,0.9)", "rgba(94,234,212,0.3)"), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, fog: false }));
  aura.scale.setScalar(30);
  ship.add(aura);

  // contact shadows
  const shadowTex = shadowTexture();
  const mkShadow = (w, d, x, z) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0, depthWrite: false }));
    m.rotation.x = -Math.PI / 2;
    m.scale.set(w, d, 1);
    m.position.set(x, 0.14, z);
    scene.add(m);
    return m;
  };
  const shipShadow = mkShadow(sev === 2 ? 22 : 15, sev === 2 ? 11 : 9, pose.x + (sev === 2 ? 2 : 0), 0);

  // where the ship scraped along the ground
  let furrow = null;
  if (sev > 0) {
    const len = sev === 2 ? 15 : 10;
    furrow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0x07090a, transparent: true, opacity: 0.55, depthWrite: false }));
    furrow.rotation.x = -Math.PI / 2;
    furrow.position.set(len / 2, 0.12, 0);
    furrow.scale.set(len + 6, sev === 2 ? 7 : 4.5, 1);
    scene.add(furrow);
  }

  // ---- the camera: where the landing left it, and where it settles ----
  let tall = false;
  const camA = new THREE.Vector3(-34, 7, 64);
  const lookA = new THREE.Vector3(23, FOOT * 0.8, 0);
  const camB = new THREE.Vector3();
  const lookB = new THREE.Vector3();
  const fwd = new THREE.Vector3();
  const tmp = new THREE.Vector3();

  function frameShots() {
    if (tall) {
      camA.set(-24, 12, 108);
      lookA.set(14, FOOT, 0);
      camB.set(-16, 9, 66);
      lookB.set(pose.x + 3, FOOT + 9, 0);
    } else {
      camA.set(-34, 7, 64);
      lookA.set(23, FOOT * 0.8, 0);
      camB.set(-30, 7, 52);
      // aim so the ship stands about a fifth of the way in from the left, clear of the card in the middle
      const toShip = Math.atan2(pose.x - camB.x, 52);
      lookB.set(camB.x + 52 * Math.tan(toShip + 0.41), FOOT * 0.9 + 9.5, 0);
    }
  }

  // ---- the explorer, standing in front of the ship ----
  const explorer = new THREE.Group();
  explorer.visible = false;
  scene.add(explorer);
  const explorerShadow = mkShadow(4.4, 2.6, 0, 0);
  let explorerMat = 0; // 0..1 fade-in after the model arrives
  let envTex = null;
  let loadedModel = null;

  function placeExplorer() {
    fwd.copy(lookB).sub(camB).setY(0).normalize();
    // toward the camera and a little to the screen's left of the ship
    const ex = pose.x + (tall ? 7 : -fwd.x * 10.5 - fwd.z * 0 + 3.5 * fwd.z);
    const ez = tall ? 15 : -fwd.z * 10.5 - 3.5 * fwd.x;
    explorer.position.set(tall ? pose.x - 9 : ex, 0, tall ? ez : ez);
    explorer.rotation.y = tall ? 0.5 : 0.75; // a three-quarter turn, looking over to the ship
    explorerShadow.position.set(explorer.position.x, 0.14, explorer.position.z);
  }

  let gone = false;
  let loadToken = 0;
  /** Puts the explorer from a model url on the ground (or takes them away with null). Safe to call again when the pilot changes. */
  function setExplorer(url) {
    const token = ++loadToken;
    if (loadedModel) {
      explorer.remove(loadedModel);
      loadedModel.traverse((o) => {
        o.geometry?.dispose?.();
        const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
        ms.forEach((m) => { for (const kx in m) if (m[kx]?.isTexture) m[kx].dispose(); m.dispose?.(); });
      });
      loadedModel = null;
    }
    explorer.visible = false;
    explorerMat = 0;
    explorerShadow.material.opacity = 0;
    if (!url) {
      if (calm) draw(0, 0);
      return;
    }
    if (!envTex) {
      const pm = new THREE.PMREMGenerator(renderer);
      envTex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
      pm.dispose();
    }
    new GLTFLoader().load(
      url,
      (gltf) => {
        if (gone || token !== loadToken) return;
        loadedModel = gltf.scene;
        const bb = new THREE.Box3().setFromObject(loadedModel);
        const k = EXPLORER_H / Math.max(0.01, bb.max.y - bb.min.y);
        loadedModel.scale.setScalar(k);
        loadedModel.position.set(-((bb.min.x + bb.max.x) / 2) * k, -bb.min.y * k, -((bb.min.z + bb.max.z) / 2) * k);
        loadedModel.traverse((o) => {
          const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
          ms.forEach((m) => {
            if (m.isMeshStandardMaterial || m.isMeshPhysicalMaterial) {
              m.envMap = envTex;
              m.envMapIntensity = 0.55;
              m.transparent = true;
              m.needsUpdate = true;
            }
          });
        });
        explorer.add(loadedModel);
        explorer.visible = true;
        placeExplorer();
        explorerMat = calm ? 1 : 0.0001;
        if (calm) draw(0, 0);
      },
      undefined,
      () => {}
    );
  }

  // ---- ambient: dust motes, smoke, fire ----
  const rand = rng(41);
  const motes = new Particles(160, { additive: true });
  const smoke = new Particles(220, { drag: 0.5 });
  const embers = new Particles(120, { additive: true, gravity: -1 });
  scene.add(smoke.points, motes.points, embers.points);
  const fireTex = glowTexture("rgba(255,240,190,1)", "rgba(255,120,40,0.7)");
  const fire = new THREE.Sprite(new THREE.SpriteMaterial({ map: fireTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  fire.visible = sev === 2;
  fire.position.set(pose.x - 1.6, 4.5, 1.5);
  scene.add(fire);

  let carry = { mote: 0, smoke: 0, ember: 0 };
  function emit(dt) {
    carry.mote += dt * 9;
    while (carry.mote >= 1) {
      carry.mote -= 1;
      motes.spawn(-30 + rand() * 110, 1 + rand() * 22, -14 + rand() * 54, 0.6 + rand() * 0.9, 0.1 + rand() * 0.3, (rand() - 0.5) * 0.6, 6 + rand() * 4, 0.16 + rand() * 0.2, 0, 0.7, 1, 0.92, 0.45);
    }
    if (sev >= 1) {
      carry.smoke += dt * (sev === 2 ? 34 : 14);
      while (carry.smoke >= 1) {
        carry.smoke -= 1;
        const dark = sev === 2 ? 0.07 : 0.3;
        smoke.spawn(pose.x + (rand() - 0.5) * 3, 3 + rand() * 3, (rand() - 0.5) * 3, 0.8 + rand() * 1.4, (sev === 2 ? 6.5 : 3.8) + rand() * 2.5, (rand() - 0.5) * 1.4, sev === 2 ? 5.4 : 4.2, sev === 2 ? 1.9 : 1.5, 2.2, dark, dark, dark, sev === 2 ? 0.26 : 0.2);
      }
    }
    if (sev === 2) {
      carry.ember += dt * 14;
      while (carry.ember >= 1) {
        carry.ember -= 1;
        embers.spawn(pose.x - 1.6 + (rand() - 0.5) * 3, 3.5 + rand() * 2, 1 + (rand() - 0.5) * 2, (rand() - 0.5) * 2.4, 5 + rand() * 6, (rand() - 0.5) * 2, 0.9 + rand() * 0.6, 0.45, 0, 1, 0.6, 0.22, 0.85);
      }
    }
  }

  // ---- the frame ----
  let hovered = false;
  let aura01 = 0;
  const T_SETTLE = 1.6; // seconds for the camera to ease from the landing's last frame to the surface framing

  function draw(t, dt) {
    const k = calm ? 1 : smooth(clamp01(t / T_SETTLE));
    const fadeIn = calm ? 1 : clamp01(t / 0.9);
    camera.position.lerpVectors(camA, camB, k);
    tmp.lerpVectors(lookA, lookB, k);
    if (!calm) {
      // a very slow breath, so the scene is never quite frozen
      camera.position.x += Math.sin(t * 0.21) * 0.45;
      camera.position.y += Math.sin(t * 0.17 + 1) * 0.18;
    }
    camera.lookAt(tmp);
    camera.fov = (44) * (tall ? 1.3 : 1);
    camera.updateProjectionMatrix();

    const shimmer = calm ? 1 : 0.88 + 0.12 * Math.sin(t * 1.3);
    world.ring.opacity = (sev === 0 ? 0.5 : 0.35) * shimmer;
    shipShadow.material.opacity = 0.75 * fadeIn;
    explorerShadow.material.opacity = 0.6 * explorerMat;
    if (explorerMat > 0 && explorerMat < 1 && !calm) explorerMat = Math.min(1, explorerMat + dt / 0.7);
    if (loadedModel) {
      loadedModel.traverse((o) => {
        const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
        ms.forEach((m) => { if (m.transparent) m.opacity = explorerMat; });
      });
      if (!calm) explorer.rotation.y = (tall ? 0.5 : 0.75) + Math.sin(t * 0.6) * 0.05;
    }

    // the ship breathes its glow; the aura answers the pointer
    aura01 = lerp(aura01, hovered ? 1 : 0, calm ? 1 : Math.min(1, dt * 8));
    aura.material.opacity = 0.5 * aura01;
    aura.position.set(0, 0, 0);
    glow.scale.setScalar(2.2 + (calm ? 0 : Math.sin(t * 2.1) * 0.15));

    if (sev === 2) {
      const f = calm ? 1 : 0.85 + 0.15 * Math.sin(t * 17) + 0.1 * Math.sin(t * 41);
      fire.material.opacity = 0.8 * f;
      fire.scale.setScalar(12 + (calm ? 0 : 2.6 * Math.sin(t * 23)));
    }

    if (!calm) {
      emit(dt);
      motes.update(dt);
      smoke.update(dt);
      embers.update(dt);
    }
    const scaleU = (renderer.domElement.height / 2) / Math.tan((camera.fov * Math.PI) / 360);
    [motes, smoke, embers].forEach((s) => (s.mat.uniforms.uScale.value = scaleU));
    renderer.render(scene, camera);
  }

  function resize() {
    const host = canvas.parentElement;
    const w = Math.max(2, host ? host.clientWidth : canvas.clientWidth);
    const h = Math.max(2, host ? host.clientHeight : canvas.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    tall = camera.aspect < 1;
    frameShots();
    if (loadedModel) placeExplorer();
    camera.updateProjectionMatrix();
    if (calm || !raf) draw(calm ? 0 : tClock, 0);
  }

  // ---- pointer ----
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  function onShip(ev) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    return ray.intersectObject(hit, false).length > 0;
  }
  const move = (ev) => {
    const on = onShip(ev);
    if (on !== hovered) {
      hovered = on;
      canvas.style.cursor = on ? "pointer" : "";
      onHover?.(on);
      if (calm) draw(0, 0);
    }
  };
  const leave = () => {
    if (hovered) {
      hovered = false;
      canvas.style.cursor = "";
      onHover?.(false);
      if (calm) draw(0, 0);
    }
  };
  const click = (ev) => {
    if (onShip(ev)) onPick?.();
  };
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerleave", leave);
  canvas.addEventListener("click", click);

  // ---- run ----
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
  ro?.observe(canvas.parentElement || canvas);
  let raf = 0;
  let tClock = 0;
  resize();
  // the air already has smoke and dust in it when the screen opens
  if (!calm) {
    for (let i = 0; i < 170; i++) {
      emit(1 / 30);
      motes.update(1 / 30);
      smoke.update(1 / 30);
      embers.update(1 / 30);
    }
  }
  let readied = false;
  const t0 = performance.now();
  let last = 0;
  if (calm) {
    draw(0, 0);
    onReady?.();
  } else {
    const loop = (now) => {
      if (gone) return;
      tClock = (now - t0) / 1000;
      const dt = Math.min(0.05, Math.max(0, tClock - last));
      last = tClock;
      draw(tClock, dt);
      if (!readied) {
        readied = true;
        onReady?.();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
  }

  function dispose() {
    gone = true;
    cancelAnimationFrame(raf);
    ro?.disconnect();
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerleave", leave);
    canvas.removeEventListener("click", click);
    world.dispose();
    scene.traverse((o) => {
      o.geometry?.dispose?.();
      const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      ms.forEach((mt) => {
        for (const kx in mt) if (mt[kx]?.isTexture) mt[kx].dispose();
        mt.dispose?.();
      });
    });
    envTex?.dispose();
    motes.geo.dispose();
    smoke.geo.dispose();
    embers.geo.dispose();
    renderer.dispose();
  }

  setExplorer(explorerUrl);
  return { dispose, resize, setExplorer };
}
