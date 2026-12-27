import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const W = 5.6;
const D = 2.4;

const shots = [
  { yaw: -0.55, pitch: 0.12, dist: 15.5, t: [0, 3.25, 0], close: 1 },
  { yaw: -0.18, pitch: 0.2, dist: 7.6, t: [-0.2, 3.15, 0.4], close: 0.55 },
  { yaw: 0.12, pitch: 0.03, dist: 8.6, t: [0, 4.3, 0], close: 0.75 },
  { yaw: 0.82, pitch: 0.08, dist: 10.5, t: [1.1, 2.3, 0.3], close: 0.7 },
  { yaw: -0.42, pitch: 0.14, dist: 17.5, t: [0, 3.4, 0], close: 1 },
];

function canvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  draw(el.getContext("2d")!);
  const tex = new THREE.CanvasTexture(el);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

const walnut = () =>
  canvasTexture(512, 512, (c) => {
    c.fillStyle = "#7a3a1c";
    c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 260; i++) {
      const x = Math.random() * 512;
      c.strokeStyle = i % 3 ? "rgba(50,18,6,.22)" : "rgba(190,110,55,.18)";
      c.lineWidth = 1 + Math.random() * 3;
      c.beginPath();
      c.moveTo(x, 0);
      c.bezierCurveTo(x + 14, 170, x - 14, 340, x + 4, 512);
      c.stroke();
    }
  });

function cup(c: CanvasRenderingContext2D, x: number, y: number, s: number) {
  c.strokeStyle = "#ffe2a0";
  c.lineWidth = s * 0.08;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(x - s * 0.5, y);
  c.lineTo(x + s * 0.5, y);
  c.bezierCurveTo(x + s * 0.45, y + s * 0.7, x - s * 0.45, y + s * 0.7, x - s * 0.5, y);
  c.moveTo(x + s * 0.48, y + s * 0.1);
  c.bezierCurveTo(x + s * 0.85, y + s * 0.05, x + s * 0.75, y + s * 0.45, x + s * 0.38, y + s * 0.4);
  c.moveTo(x - s * 0.65, y + s * 0.72);
  c.lineTo(x + s * 0.65, y + s * 0.72);
  c.moveTo(x, y - s * 0.12);
  c.bezierCurveTo(x - s * 0.3, y - s * 0.35, x + s * 0.3, y - s * 0.45, x, y - s * 0.7);
  c.stroke();
}

const dot = (color: string) =>
  canvasTexture(64, 64, (c) => {
    const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, 64, 64);
  });

export function createCartScene(canvas: HTMLCanvasElement, reduce: boolean) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  const hemi = new THREE.HemisphereLight("#fff1dc", "#6b2a22", 0.9);
  const sun = new THREE.DirectionalLight("#ffd9a8", 2.2);
  sun.position.set(-6, 10, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 9, bottom: -3 });
  sun.shadow.bias = -0.0005;
  scene.add(hemi, sun);

  const grain = walnut();
  const std = (p: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(p);
  const wood = std({ map: grain, roughness: 0.45 });
  const iron = std({ color: "#1b1412", metalness: 0.7, roughness: 0.4 });
  const steel = std({ color: "#e3e5e8", metalness: 1, roughness: 0.28 });
  const brass = std({ color: "#d9a945", metalness: 1, roughness: 0.3 });
  const maroon = std({ color: "#7a2430", roughness: 0.75, side: THREE.DoubleSide });
  const led = std({ color: "#ffd98a", emissive: "#ffbe4d", emissiveIntensity: 1.6 });
  const glass = std({ color: "#dff3ff", transparent: true, opacity: 0.14, roughness: 0.05, metalness: 0.3, depthWrite: false });

  const cart = new THREE.Group();
  scene.add(cart);

  const add = (geo: THREE.BufferGeometry, mat: THREE.Material | THREE.Material[], x: number, y: number, z: number, parent: THREE.Object3D = cart) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = mat !== glass;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const box = (w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number) =>
    add(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
  const cyl = (rt: number, rb: number, h: number, mat: THREE.Material, x: number, y: number, z: number) =>
    add(new THREE.CylinderGeometry(rt, rb, h, 32), mat, x, y, z);

  box(W, 1.6, D, wood, 0, 1.85, 0);
  for (const y of [1.1, 2.56]) {
    box(W - 0.1, 0.035, 0.03, led, 0, y, D / 2 + 0.02);
    box(0.03, 0.035, D - 0.1, led, W / 2 + 0.02, y, 0);
    box(0.03, 0.035, D - 0.1, led, -W / 2 - 0.02, y, 0);
  }
  for (let x = -0.85; x <= 0.86; x += 0.1) box(0.045, 1.4, 0.04, wood, x, 1.83, D / 2 + 0.02);
  for (const cx of [-1.85, 1.85]) {
    for (const side of [-0.37, 0.37]) {
      box(0.72, 1.18, 0.05, wood, cx + side, 1.83, D / 2 + 0.03);
      box(0.035, 0.34, 0.05, steel, cx + side * 0.25, 1.86, D / 2 + 0.09);
      for (const hy of [1.45, 2.2]) box(0.07, 0.14, 0.02, brass, cx + side * 1.9, hy, D / 2 + 0.065);
    }
  }

  const emblem = canvasTexture(512, 512, (c) => {
    c.fillStyle = "#3a1a0c";
    c.fillRect(0, 0, 512, 512);
    c.strokeStyle = "#ffd98a";
    c.lineWidth = 12;
    c.beginPath();
    c.arc(256, 256, 236, 0, 7);
    c.stroke();
    c.lineWidth = 3;
    c.beginPath();
    c.arc(256, 256, 212, 0, 7);
    c.stroke();
    cup(c, 256, 160, 120);
    c.fillStyle = "#ffe8b4";
    c.textAlign = "center";
    c.font = "700 84px Georgia, serif";
    c.fillText("GOLDEN", 256, 345);
    c.font = "700 46px Georgia, serif";
    c.fillText("CHAI DHABA", 256, 405);
  });
  const disc = add(new THREE.CircleGeometry(0.7, 64), new THREE.MeshBasicMaterial({ map: emblem, toneMapped: false }), 0, 1.83, D / 2 + 0.11);
  disc.castShadow = false;
  add(new THREE.TorusGeometry(0.71, 0.04, 16, 80), brass, 0, 1.83, D / 2 + 0.11);

  const boardMat = new THREE.MeshBasicMaterial({ color: "#6b1c22", toneMapped: false });
  const board = add(new THREE.PlaneGeometry(1.4, 1.45), boardMat, W / 2 + 0.035, 1.83, 0);
  board.rotation.y = Math.PI / 2;
  const img = new Image();
  img.onload = () => {
    const k = img.width / 2212;
    boardMat.map = canvasTexture(540, 560, (c) => c.drawImage(img, 1672 * k, 470 * k, 540 * k, 560 * k, 0, 0, 540, 560));
    boardMat.color.set("#ffffff");
    boardMat.needsUpdate = true;
  };
  img.src = "/images/emblem.webp";

  box(W + 0.15, 0.1, D + 0.2, steel, 0, 2.7, 0);
  for (const s of [-1, 1]) {
    box(1, 0.09, D - 0.5, wood, s * (W / 2 + 0.5), 2.6, 0);
    for (const z of [-0.8, 0.8]) {
      const chain = cyl(0.015, 0.015, 1.25, steel, s * (W / 2 + 0.47), 3.02, z);
      chain.rotation.z = s * 0.85;
    }
  }

  for (const x of [-W / 2, W / 2]) for (const z of [-D / 2, D / 2]) box(0.12, 2.95, 0.12, iron, x, 4.2, z);
  box(W, 0.1, D, wood, 0, 3.82, 0);
  box(W - 0.15, 0.03, 0.03, led, 0, 3.82, D / 2 + 0.02);
  box(W - 0.3, 0.05, 0.7, wood, 0, 4.72, -0.75);
  box(W - 0.3, 0.02, 0.02, led, 0, 5.26, D / 2 - 0.2);
  box(W, 1.35, 0.04, wood, 0, 4.55, -D / 2);
  box(W - 0.15, 0.75, 0.02, glass, 0, 4.22, D / 2);
  box(W - 0.15, 0.55, 0.02, glass, 0, 3.02, D / 2);
  for (const s of [-1, 1]) box(0.02, 1.3, D - 0.15, glass, (s * W) / 2, 4.5, 0);

  const jarGlass = std({ color: "#fff6e2", transparent: true, opacity: 0.24, roughness: 0.05, metalness: 0.2, depthWrite: false });
  const lid = std({ color: "#c8352b", roughness: 0.35 });
  const cookieGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.045, 14);
  const bakes = ["#d79a4a", "#b9742f", "#e3b366"].map((color) => std({ color, roughness: 0.8 }));
  for (let i = 0; i < 10; i++) {
    const x = -2.45 + i * 0.545;
    for (let n = 0; n < 16; n++) {
      const c = add(cookieGeo, bakes[i % 3], x + Math.sin(n * 2.4) * 0.11, 3.91 + n * 0.027, 0.65 + Math.cos(n * 2.4) * 0.11);
      c.rotation.set(Math.sin(n) * 0.4, 0, Math.cos(n * 3) * 0.4);
    }
    cyl(0.23, 0.23, 0.54, jarGlass, x, 4.15, 0.65).castShadow = false;
    cyl(0.17, 0.18, 0.09, lid, x, 4.46, 0.65);
  }
  const packs = ["#f2b92c", "#c8352b", "#2f5fa8", "#f2b92c", "#d86a24"].map((color) => std({ color, roughness: 0.55 }));
  for (let i = 0; i < 24; i++) box(0.19, 0.3 + (i % 3) * 0.04, 0.16, packs[i % 5], -2.55 + i * 0.222, 4.93, -0.6);

  const stoveY = 2.87;
  box(1.5, 0.22, 0.75, steel, 0, stoveY, 0.4);
  for (const x of [-0.45, 0, 0.45]) {
    const knob = cyl(0.06, 0.06, 0.07, iron, x, stoveY, 0.8);
    knob.rotation.x = Math.PI / 2;
  }
  for (const x of [-0.38, 0.38]) add(new THREE.TorusGeometry(0.2, 0.025, 8, 32), iron, x, 3.01, 0.4).rotation.x = Math.PI / 2;
  const flame = new THREE.MeshBasicMaterial({ color: "#4aa8ff", transparent: true, opacity: 0.85 });
  const flames: THREE.Mesh[] = [];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    flames.push(add(new THREE.ConeGeometry(0.03, 0.12, 8), flame, -0.38 + Math.cos(a) * 0.17, 3.05, 0.4 + Math.sin(a) * 0.17));
  }
  const profile = [[0, 0], [0.3, 0], [0.33, 0.05], [0.33, 0.34], [0.27, 0.45], [0.14, 0.5], [0.14, 0.53], [0, 0.56]].map(([x, y]) => new THREE.Vector2(x, y));
  add(new THREE.LatheGeometry(profile, 48), steel, -0.38, 3.08, 0.4);
  add(new THREE.SphereGeometry(0.05, 16, 12), iron, -0.38, 3.67, 0.4);
  add(new THREE.TorusGeometry(0.24, 0.022, 10, 32, Math.PI), iron, -0.38, 3.55, 0.4);
  const spout = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.08, 3.22, 0.4), new THREE.Vector3(0.1, 3.34, 0.4), new THREE.Vector3(0.15, 3.52, 0.4), new THREE.Vector3(0.27, 3.58, 0.4)]);
  add(new THREE.TubeGeometry(spout, 24, 0.045, 10), steel, 0, 0, 0);

  cyl(0.34, 0.34, 0.95, steel, 2.15, 3.23, 0.1);
  add(new THREE.SphereGeometry(0.34, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), brass, 2.15, 3.7, 0.1).scale.y = 0.45;
  add(new THREE.SphereGeometry(0.06, 16, 12), brass, 2.15, 3.89, 0.1);
  [1.05, 1.36, 1.64].forEach((x, i) => {
    cyl(0.13, 0.13, 0.46 - i * 0.07, steel, x, 2.98 - i * 0.035, 0.55);
    add(new THREE.SphereGeometry(0.035, 12, 8), iron, x, 3.24 - i * 0.07, 0.55);
  });
  const paper = std({ color: "#d8b184", roughness: 0.9 });
  for (const [x, n] of [[-1.15, 9], [-1.42, 6], [-1.7, 4]]) for (let i = 0; i < n; i++) cyl(0.11, 0.08, 0.075, paper, x, 2.8 + i * 0.065, 0.55);
  const water = std({ color: "#cfeaff", transparent: true, opacity: 0.55, roughness: 0.05 });
  const cap = std({ color: "#2763c4" });
  for (let i = 0; i < 4; i++)
    for (const z of [0.3, 0.62]) {
      const x = -2.55 + i * 0.19;
      cyl(0.08, 0.08, 0.42, water, x, 2.96, z);
      cyl(0.035, 0.035, 0.07, cap, x, 3.2, z);
    }

  const sign = (text: string, w: number) =>
    canvasTexture(Math.round(w * 256), 200, (c) => {
      const cw = c.canvas.width;
      c.drawImage(grain.image as HTMLCanvasElement, 0, 0, cw, 200);
      c.fillStyle = "rgba(30,8,2,.35)";
      c.fillRect(0, 0, cw, 200);
      c.strokeStyle = "#ffd98a";
      c.lineWidth = 6;
      c.strokeRect(14, 14, cw - 28, 172);
      c.fillStyle = "#ffeab8";
      c.shadowColor = "#ffb13b";
      c.shadowBlur = 22;
      c.textBaseline = "middle";
      c.textAlign = "center";
      let size = 100;
      do c.font = `700 ${size--}px Georgia, serif`;
      while (c.measureText(text).width > cw - 190);
      c.fillText(text, cw / 2 + 55, 104);
      cup(c, (cw - c.measureText(text).width) / 2 - 15, 92, 70);
    });
  const lit = (map: THREE.Texture) => new THREE.MeshBasicMaterial({ map, toneMapped: false });
  const front = lit(sign("GOLDEN CHAI DHABA", W + 0.2));
  const sideSign = lit(sign("GOLDEN CHAI DHABA", D + 0.2));
  add(new THREE.BoxGeometry(W + 0.2, 0.78, D + 0.2), [sideSign, sideSign, wood, wood, front, wood], 0, 6.04, 0);
  box(W + 0.5, 0.1, D + 0.5, iron, 0, 6.48, 0);
  for (let x = -2.9; x <= 2.9; x += 0.25) box(0.09, 0.05, D + 0.5, iron, x, 6.55, 0);

  const aw = W - 0.2;
  const awning = new THREE.Group();
  awning.position.set(0, 5.62, D / 2 + 0.1);
  awning.rotation.x = 0.36;
  cart.add(awning);
  const roof = add(new THREE.PlaneGeometry(aw, 1.15), maroon, 0, 0, 0.575, awning);
  roof.rotation.x = -Math.PI / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-aw / 2, 0);
  shape.lineTo(aw / 2, 0);
  const n = 18;
  const step = aw / n;
  for (let i = 0; i < n; i++) {
    const x = aw / 2 - i * step;
    shape.lineTo(x, -0.1);
    shape.quadraticCurveTo(x - step / 2, -0.34, x - step, -0.1);
  }
  add(new THREE.ShapeGeometry(shape), maroon, 0, 0, 1.15, awning);

  const wheels: THREE.Group[] = [];
  for (const x of [-1.95, 1.95])
    for (const z of [-D / 2 - 0.05, D / 2 + 0.05]) {
      const wheel = new THREE.Group();
      wheel.position.set(x, 0.78, z);
      cart.add(wheel);
      add(new THREE.TorusGeometry(0.7, 0.075, 16, 64), iron, 0, 0, 0, wheel);
      add(new THREE.TorusGeometry(0.61, 0.025, 8, 64), brass, 0, 0, 0, wheel);
      for (let i = 0; i < 12; i++) add(new THREE.CylinderGeometry(0.012, 0.012, 1.22, 6), steel, 0, 0, 0, wheel).rotation.z = (i / 12) * Math.PI;
      add(new THREE.SphereGeometry(0.11, 16, 12), brass, 0, 0, 0, wheel);
      wheels.push(wheel);
    }

  const glow = new THREE.PointLight("#ffb658", 9, 6);
  glow.position.set(0, 5.1, 0.7);
  const hearth = new THREE.PointLight("#ffa23c", 4, 5);
  hearth.position.set(0, 3.6, 1.1);
  cart.add(glow, hearth);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.28 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);
  for (const r of [4.6, 5.4]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.018, 8, 128), brass);
    ring.rotation.x = Math.PI / 2;
    scene.add(ring);
  }

  const puff = dot("rgba(255,250,240,.9)");
  const steam = Array.from({ length: 14 }, (_, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff, transparent: true, depthWrite: false }));
    cart.add(s);
    return { s, o: i / 14 };
  });

  const bulbs: number[] = [];
  for (const [z, y] of [[-2.4, 8.2], [0.2, 8.6], [-4, 7.4]])
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      bulbs.push(-7 + u * 14, y - Math.sin(u * Math.PI * 2) ** 2 * 0.8, z);
    }
  const petalsData: number[] = [];
  for (let i = 0; i < 220; i++) petalsData.push((Math.random() - 0.5) * 12, Math.random() * 9, (Math.random() - 0.5) * 6);
  const points = (data: number[], color: string, size: number) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(data, 3));
    const p = new THREE.Points(g, new THREE.PointsMaterial({ map: dot(color), size, transparent: true, depthWrite: false, toneMapped: false }));
    scene.add(p);
    return p;
  };
  const lights = points(bulbs, "rgba(255,222,140,1)", 0.34);
  const petals = points(petalsData, "rgba(255,150,30,1)", 0.16);

  let stage = 0;
  let smooth = 0;
  let drag = 0;
  let dragging: number | null = null;
  let w = 1;
  let h = 1;

  const down = (e: PointerEvent) => (dragging = e.clientX);
  const move = (e: PointerEvent) => {
    if (dragging === null) return;
    drag = THREE.MathUtils.clamp(drag - (e.clientX - dragging) * 0.008, -1.4, 1.4);
    dragging = e.clientX;
  };
  const up = () => (dragging = null);
  canvas.addEventListener("pointerdown", down);
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);

  const resize = () => {
    w = canvas.clientWidth || 1;
    h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const wide = w >= 1024;
    camera.setViewOffset(w, h, wide ? -w * 0.19 : 0, wide ? 0 : h * 0.19, w, h);
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  const target = new THREE.Vector3();
  const clock = new THREE.Clock();
  const frame = () => {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    smooth = reduce ? stage : THREE.MathUtils.damp(smooth, stage, 5, dt);
    if (dragging === null) drag = THREE.MathUtils.damp(drag, 0, 1.2, dt);
    const i = Math.min(Math.floor(smooth), shots.length - 2);
    const u = THREE.MathUtils.smoothstep(smooth - i, 0, 1);
    const a = shots[i];
    const b = shots[i + 1];
    const mix = (x: number, y: number) => x + (y - x) * u;
    const fit = THREE.MathUtils.clamp(0.95 / camera.aspect, 1, 2.1);
    const dist = mix(a.dist, b.dist) * (1 + (fit - 1) * mix(a.close, b.close));
    const yaw = mix(a.yaw, b.yaw) + drag + (reduce ? 0 : Math.sin(t * 0.25) * 0.05);
    const pitch = mix(a.pitch, b.pitch);
    target.set(mix(a.t[0], b.t[0]), mix(a.t[1], b.t[1]), mix(a.t[2], b.t[2]));
    camera.position.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(dist).add(target);
    camera.lookAt(target);

    const night = THREE.MathUtils.clamp(smooth - 3, 0, 1);
    hemi.intensity = 0.9 - night * 0.45;
    sun.intensity = 2.2 - night * 1.3;
    glow.intensity = 9 + night * 8;
    (lights.material as THREE.PointsMaterial).opacity = night;
    (petals.material as THREE.PointsMaterial).opacity = night;

    if (!reduce) {
      wheels.forEach((wh) => (wh.rotation.z = smooth * 0.9));
      flames.forEach((f, k) => (f.scale.y = 0.8 + Math.sin(t * 14 + k) * 0.25));
      const pos = petals.geometry.attributes.position as THREE.BufferAttribute;
      for (let k = 0; k < pos.count; k++) pos.setY(k, (pos.getY(k) - dt * 0.6 + 9) % 9);
      pos.needsUpdate = true;
    }
    steam.forEach(({ s, o }) => {
      const life = (o + (reduce ? 0 : t * 0.22)) % 1;
      s.position.set(0.3 + life * 0.35 + Math.sin(life * 9 + o * 20) * 0.08, 3.6 + life * 1.1, 0.45);
      s.scale.setScalar(0.12 + life * 0.55);
      s.material.opacity = Math.sin(life * Math.PI) * 0.45;
    });
    renderer.render(scene, camera);
  };

  const io = new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? frame : null));
  io.observe(canvas);

  return {
    setStage: (s: number) => (stage = THREE.MathUtils.clamp(s, 0, shots.length - 1)),
    dispose: () => {
      renderer.setAnimationLoop(null);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      canvas.removeEventListener("pointerdown", down);
      renderer.dispose();
      pmrem.dispose();
    },
  };
}
