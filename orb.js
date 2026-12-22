import * as T from "three";
import { gsap } from "gsap";
let draw, frame, obs;
export function stop() {
  cancelAnimationFrame(frame);
  obs?.disconnect();
  draw?.();
}
export function orb(el) {
  if (!el) return;
  const canvas = el.querySelector("canvas");
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!gl) return;
  const renderer = new T.WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
  renderer.setSize(320, 236, false);
  const scene = new T.Scene(),
    cam = new T.OrthographicCamera(-1.6, 1.6, 1.18, -1.18, 0.01, 30);
  cam.position.z = 5;
  let group = new T.Group();
  scene.add(group);
  let arr = [],
    colors = [];
  for (let j = 0; j < 88; j++) {
    const b = (j / 88) * Math.PI * 2;
    for (let i = 0; i < 205; i++) {
      const a = (i / 205) * Math.PI * 2,
        w = a * 3 + Math.sin(b),
        r = 0.687 + 0.199 * Math.cos(b) + 0.105 * Math.sin(w);
      arr.push(
        r * Math.cos(a),
        r * Math.sin(a),
        0.32 * Math.sin(b) + 0.24 * Math.cos(w),
      );
      const col = new T.Color().setHSL(
        0.49 + 0.102 * Math.cos(a) + 0.03 * Math.sin(b),
        0.85,
        0.5 + 0.25 * Math.cos(b + 1),
      );
      colors.push(col.r, col.g, col.b);
    }
  }
  const geom = new T.BufferGeometry();
  geom.setAttribute("position", new T.Float32BufferAttribute(arr, 3));
  geom.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  const mat = new T.PointsMaterial({
    vertexColors: true,
    size: 1.32 * renderer.getPixelRatio(),
    transparent: true,
    opacity: 0.84,
    sizeAttenuation: false,
    depthWrite: false,
  });
  group.add(new T.Points(geom, mat));
  const motion = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  let last = -1000,
    tilt = { x: 0.53, y: 0.34 },
    visible = true;
  el.onpointermove = (e) => {
    if (motion) {
      let b = el.getBoundingClientRect();
      gsap.to(tilt, {
        x: (e.clientY - b.top) / b.height,
        y: (e.clientX - b.left) / b.width,
        duration: 0.45,
        overwrite: true,
      });
    }
  };
  const tick = (t) => {
    if (!visible) return;
    if (t - last > 40 && !document.hidden) {
      group.rotation.set(tilt.x, tilt.y, t * 0.00019 - 0.65);
      renderer.render(scene, cam);
      last = t;
    }
    if (motion) frame = requestAnimationFrame(tick);
  };
  obs = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    cancelAnimationFrame(frame);
    if (visible) tick(performance.now());
  });
  obs.observe(el);
  draw = () => {
    gsap.killTweensOf(tilt);
    geom.dispose();
    mat.dispose();
    renderer.dispose();
    draw = null;
  };
  el.classList.add("rendered");
}
