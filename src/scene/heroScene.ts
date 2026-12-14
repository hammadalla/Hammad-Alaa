/**
 * Hero scene: one floating sheet carrying a wireframe layout, above a deck of
 * four plates, one copper plate glowing between them.
 *
 * Rules from design-direction.md, all enforced here:
 *  - procedural materials only (painted equirect env -> PMREM, three lights)
 *  - idle rotation ~0.22 on a sine, +/-0.1; pointer parallax 0.04 lerp
 *  - both off under prefers-reduced-motion
 *  - render loop stops when the hero leaves the viewport
 *  - DPR capped at 1.5
 *  - no pointer parallax on touch
 */
import {
  ACESFilmicToneMapping,
  AmbientLight,
  CanvasTexture,
  ClampToEdgeWrapping,
  Clock,
  DirectionalLight,
  EquirectangularReflectionMapping,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  PointLight,
  Scene,
  Shape,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three';
import type { BufferGeometry, Material, Texture } from 'three';
import { sceneTheme } from '../theme/active/scene';

export type HeroSceneOptions = {
  canvas: HTMLCanvasElement;
  wrap: HTMLElement;
  onFail?: () => void;
};

export type HeroSceneHandle = { dispose: () => void };

function roundedRect(w: number, h: number, r: number): Shape {
  const s = new Shape();
  s.moveTo(-w / 2 + r, -h / 2);
  s.lineTo(w / 2 - r, -h / 2);
  s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  s.lineTo(-w / 2 + r, h / 2);
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  s.lineTo(-w / 2, -h / 2 + r);
  s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  return s;
}

function slab(w: number, h: number, depth: number): ExtrudeGeometry {
  const geo = new ExtrudeGeometry(roundedRect(w, h, 0.1), {
    depth,
    bevelEnabled: true,
    bevelSize: 0.018,
    bevelThickness: 0.018,
    bevelSegments: 2,
    curveSegments: 12,
  });
  geo.center();
  return geo;
}

/** Dark studio, warm key upper-left, cool bounce right, two softbox streaks. */
function envTexture(): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (!ctx) throw new Error('2D canvas unavailable');

  const base = ctx.createLinearGradient(0, 0, 0, 512);
  base.addColorStop(0, sceneTheme.env.top);
  base.addColorStop(0.45, sceneTheme.env.middle);
  base.addColorStop(1, sceneTheme.env.bottom);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 1024, 512);

  const blob = (x: number, y: number, r: number, col: string) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 512);
  };
  blob(300, 90, 260, sceneTheme.env.warmBlob);
  blob(820, 250, 300, sceneTheme.env.coolBlob);
  blob(520, 450, 240, sceneTheme.env.accentBlob);

  const strip = (y: number, h: number, alpha: number) => {
    const g = ctx.createLinearGradient(0, y - h, 0, y + h);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.5, `${sceneTheme.env.strip}${alpha})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, y - h, 1024, h * 2);
  };
  strip(60, 42, 0.9);
  strip(300, 26, 0.5);
  strip(430, 18, 0.3);

  const tex = new CanvasTexture(c);
  tex.mapping = EquirectangularReflectionMapping;
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

/** The top sheet carries a wireframe: the object is a layout, in 3D. */
function wireframeTexture(): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 656;
  const ctx = c.getContext('2d');
  if (!ctx) throw new Error('2D canvas unavailable');

  ctx.fillStyle = sceneTheme.paper.sheet;
  ctx.fillRect(0, 0, 1024, 656);

  ctx.strokeStyle = sceneTheme.paper.grid;
  ctx.lineWidth = 1;
  for (let x = 0; x <= 1024; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 656);
    ctx.stroke();
  }
  for (let y = 0; y <= 656; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  const box = (x: number, y: number, w: number, h: number, r: number, fill: string) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
  };
  const ink = (alpha: number) => `${sceneTheme.paper.ink}${alpha})`;
  box(64, 56, 120, 14, 7, ink(0.55)); // wordmark
  box(760, 54, 60, 12, 6, ink(0.22)); // nav
  box(840, 54, 60, 12, 6, ink(0.22));
  box(920, 48, 40, 24, 12, ink(0.75)); // button

  box(64, 132, 560, 46, 6, ink(0.82)); // headline lines
  box(64, 190, 470, 46, 6, ink(0.82));
  box(64, 250, 300, 46, 6, sceneTheme.paper.accent); // accent line

  box(64, 330, 380, 10, 5, ink(0.3)); // body copy
  box(64, 352, 340, 10, 5, ink(0.3));
  box(64, 374, 300, 10, 5, ink(0.3));

  box(64, 432, 150, 40, 20, ink(0.8)); // cta
  box(230, 432, 150, 40, 20, ink(0.12));

  box(664, 132, 296, 340, 10, ink(0.12)); // image block
  ctx.strokeStyle = ink(0.18);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(664, 472);
  ctx.lineTo(960, 132);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(664, 132);
  ctx.lineTo(960, 472);
  ctx.stroke();

  box(64, 540, 240, 12, 6, ink(0.16)); // footer
  box(64, 566, 180, 12, 6, ink(0.16));

  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  // ExtrudeGeometry UVs are shape coordinates, so fit them to the sheet.
  tex.wrapS = ClampToEdgeWrapping;
  tex.wrapT = ClampToEdgeWrapping;
  tex.repeat.set(1 / 2.42, 1 / 1.55);
  tex.offset.set(0.5, 0.5);
  return tex;
}

export function createHeroScene({ canvas, wrap, onFail }: HeroSceneOptions): HeroSceneHandle {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = sceneTheme.toneMappingExposure;
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 60);
  camera.position.set(0, 0, 10.6);

  const textures: Texture[] = [];
  const geometries: BufferGeometry[] = [];
  const materials: Material[] = [];

  const env = envTexture();
  textures.push(env);
  const pmrem = new PMREMGenerator(renderer);
  const envRT = pmrem.fromEquirectangular(env);
  scene.environment = envRT.texture;

  const graphite = new MeshStandardMaterial({
    color: sceneTheme.graphite,
    metalness: 1,
    roughness: 0.22,
    envMapIntensity: 1.5,
  });
  const graphiteDark = new MeshStandardMaterial({
    color: sceneTheme.graphiteDark,
    metalness: 1,
    roughness: 0.32,
    envMapIntensity: 1.2,
  });
  const copper = new MeshStandardMaterial({
    color: sceneTheme.copper,
    metalness: 1,
    roughness: 0.26,
    envMapIntensity: 1.5,
  });
  const paperMap = wireframeTexture();
  textures.push(paperMap);
  const paper = new MeshStandardMaterial({
    color: 0xffffff,
    map: paperMap,
    metalness: 0,
    roughness: 0.58,
    envMapIntensity: 0.7,
  });
  materials.push(graphite, graphiteDark, copper, paper);

  const group = new Group();
  group.rotation.set(0.34, -0.66, 0.02);
  group.position.set(0.12, 0.16, 0);
  group.scale.setScalar(0.94);
  scene.add(group);

  const layers: {
    w: number;
    h: number;
    d: number;
    mat: MeshStandardMaterial;
    pos: [number, number, number];
    rot: [number, number, number];
  }[] = [
    { w: 2.42, h: 1.55, d: 0.025, mat: paper, pos: [-0.3, 0.5, 0.52], rot: [0.02, 0, 0.05] },
    { w: 2.56, h: 1.64, d: 0.05, mat: copper, pos: [-0.2, 0.24, 0.06], rot: [0, 0, 0.02] },
    { w: 2.6, h: 1.66, d: 0.08, mat: graphiteDark, pos: [0, -0.04, -0.4], rot: [0, 0, 0.005] },
    { w: 2.6, h: 1.66, d: 0.08, mat: graphite, pos: [0.22, -0.32, -0.86], rot: [0, 0, -0.005] },
    { w: 2.6, h: 1.66, d: 0.08, mat: graphiteDark, pos: [0.44, -0.6, -1.32], rot: [0, 0, -0.01] },
  ];

  for (const layer of layers) {
    const geo = slab(layer.w, layer.h, layer.d);
    geometries.push(geo);
    const mesh = new Mesh(geo, layer.mat);
    mesh.position.set(...layer.pos);
    mesh.rotation.set(...layer.rot);
    group.add(mesh);
  }

  const key = new DirectionalLight(sceneTheme.lights.key, 3.4);
  key.position.set(-6, 4.5, 6);
  const rim = new DirectionalLight(sceneTheme.lights.rim, 2.2);
  rim.position.set(-1, 5, -6);
  const bounce = new PointLight(sceneTheme.lights.bounce, 2.2, 12, 2);
  bounce.position.set(1.8, -2.6, 1.4);
  const ambient = new AmbientLight(sceneTheme.lights.ambient, 1);
  scene.add(key, rim, bounce, ambient);

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointerMove = (event: PointerEvent) => {
    pointer.tx = (event.clientX / window.innerWidth - 0.5) * 2;
    pointer.ty = (event.clientY / window.innerHeight - 0.5) * 2;
  };
  const parallax = !reduced && finePointer;
  if (parallax) window.addEventListener('pointermove', onPointerMove, { passive: true });

  const resize = () => {
    const rect = wrap.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    renderer.setSize(rect.width, rect.height, false);
    camera.aspect = rect.width / rect.height;
    camera.position.z = rect.width < 620 ? 5.4 : 10.6;
    camera.updateProjectionMatrix();
    if (reduced) renderer.render(scene, camera);
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(wrap);
  resize();

  const clock = new Clock();
  let rafId = 0;
  let running = false;
  let disposed = false;

  const frame = () => {
    if (disposed || !running) return;
    rafId = requestAnimationFrame(frame);
    const t = clock.getElapsedTime();

    if (!reduced) {
      group.rotation.y = Math.sin(t * 0.22) * 0.1 - 0.04;
      group.position.y = Math.sin(t * 0.5) * 0.06;
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;
      camera.position.x = pointer.x * 0.42;
      camera.position.y = -pointer.y * 0.3;
      camera.lookAt(0, 0, 0);
    }

    renderer.render(scene, camera);
  };

  const start = () => {
    if (disposed || running) return;
    running = true;
    clock.start();
    frame();
  };

  const stop = () => {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  };

  // Stop the render loop once the hero is off screen.
  const visibility = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      if (entry.isIntersecting) start();
      else stop();
    },
    { threshold: 0 },
  );
  visibility.observe(canvas);

  if (reduced) {
    renderer.render(scene, camera);
  } else {
    start();
  }

  const onContextLost = (event: Event) => {
    event.preventDefault();
    stop();
    onFail?.();
  };
  canvas.addEventListener('webglcontextlost', onContextLost);

  const onResize = () => {
    if (reduced) resize();
  };
  window.addEventListener('resize', onResize);

  return {
    dispose() {
      disposed = true;
      stop();
      visibility.disconnect();
      resizeObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      window.removeEventListener('resize', onResize);
      if (parallax) window.removeEventListener('pointermove', onPointerMove);
      for (const geo of geometries) geo.dispose();
      for (const mat of materials) mat.dispose();
      for (const tex of textures) tex.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
