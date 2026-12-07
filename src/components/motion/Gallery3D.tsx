import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export type Project = { name: string; type: string; src: string };

export default function Gallery3D({ projects }: { projects: Project[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const goRef = useRef<(d: number) => void>(() => {});
  const [idx, setIdx] = useState(0);
  const [noGL, setNoGL] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || projects.length === 0) return;

    const N = projects.length;
    const STEP = (Math.PI * 2) / N;
    const R = 3.8;
    const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setNoGL(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    stage.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    const ring = new THREE.Group();
    scene.add(ring);

    const disposables: { dispose: () => void }[] = [];
    const meshes: THREE.Mesh[] = [];

    const makeTexture = (img: HTMLImageElement) => {
      const c = document.createElement("canvas");
      c.width = 800; c.height = 600;
      const x = c.getContext("2d")!;
      x.beginPath();
      if (x.roundRect) x.roundRect(0, 0, 800, 600, 26); else x.rect(0, 0, 800, 600);
      x.clip();
      x.fillStyle = "#0E1A24"; x.fillRect(0, 0, 800, 600);
      x.fillStyle = "#1A2D3A"; x.fillRect(0, 0, 800, 46);
      ["#F97316", "#E3B341", "#59C39A"].forEach((k, i) => {
        x.fillStyle = k; x.beginPath(); x.arc(28 + i * 24, 23, 7, 0, 7); x.fill();
      });
      x.fillStyle = "#0B151D"; x.fillRect(150, 11, 500, 24);
      const s = Math.max(800 / img.width, 554 / img.height);
      const w = img.width * s, h = img.height * s;
      x.drawImage(img, (800 - w) / 2, 46, w, h);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      return t;
    };

    const geo = new THREE.PlaneGeometry(3.0, 2.25);
    disposables.push(geo);
    projects.forEach((p, i) => {
      const mat = new THREE.MeshBasicMaterial({ color: 0x14232e, transparent: true, side: THREE.DoubleSide });
      disposables.push(mat);
      const m = new THREE.Mesh(geo, mat);
      const a = i * STEP;
      m.position.set(Math.sin(a) * R, 0, Math.cos(a) * R);
      m.rotation.y = a;
      m.userData = { i, a };
      ring.add(m);
      meshes.push(m);
      const im = new Image();
      im.onload = () => {
        const t = makeTexture(im);
        disposables.push(t);
        mat.map = t; mat.color.set(0xffffff); mat.needsUpdate = true;
      };
      im.src = p.src;
    });

    ([[R + 0.8, 0.5], [R - 0.9, 0.22]] as const).forEach(([r, o]) => {
      const g = new THREE.TorusGeometry(r, 0.014, 8, 180);
      const m = new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: o });
      disposables.push(g, m);
      const f = new THREE.Mesh(g, m);
      f.rotation.x = Math.PI / 2; f.position.y = -1.5;
      ring.add(f);
    });

    const pg = new THREE.BufferGeometry();
    const pa: number[] = [];
    for (let i = 0; i < 180; i++) pa.push((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 9);
    pg.setAttribute("position", new THREE.Float32BufferAttribute(pa, 3));
    const pm = new THREE.PointsMaterial({ color: 0xf97316, size: 0.05, transparent: true, opacity: 0.6 });
    disposables.push(pg, pm);
    const pts = new THREE.Points(pg, pm);
    scene.add(pts);

    let px = 0, py = 0, cur = 0, tgt = 0, current = 0;
    let drag = false, lx = 0, moved = 0, paused = false, visible = true;
    let resumeTimer = 0;
    const t0 = performance.now();

    const pause = () => {
      paused = true;
      clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        paused = false;
      }, 8000);
    };

    const setLabel = () => {
      current = ((Math.round(-tgt / STEP) % N) + N) % N;
      setIdx(current);
    };
    goRef.current = (d: number) => { pause(); tgt -= d * STEP; setLabel(); };

    const layout = () => {
      const w = stage.clientWidth, h = stage.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      const cardW = 3.0, margin = 1.55; // front card uses about 65 percent of the box width
      const dist = (cardW * margin) / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect);
      camera.position.set(0, 0.3, R + Math.max(dist, 5.5));
      camera.lookAt(0, 0, 0);
      ring.position.set(0, -0.2, 0);
      camera.updateProjectionMatrix();
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(stage);

    const onDown = (e: PointerEvent) => { drag = true; lx = e.clientX; moved = 0; pause(); };
    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width - 0.5) * 2;
      py = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (drag) { const d = e.clientX - lx; lx = e.clientX; moved += Math.abs(d); tgt += d * 0.006; }
    };
    const onUp = (e: PointerEvent) => {
      if (!drag) return;
      drag = false;
      if (moved < 6) {
        const r = stage.getBoundingClientRect();
        const v = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        const rc = new THREE.Raycaster();
        rc.setFromCamera(v, camera);
        const hit = rc.intersectObjects(meshes)[0];
        if (hit) {
          let d = (hit.object.userData.i as number) - current;
          if (d > N / 2) d -= N;
          if (d < -N / 2) d += N;
          tgt -= d * STEP;
        }
      }
      tgt = Math.round(tgt / STEP) * STEP;
      setLabel();
    };
    stage.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; });
    io.observe(stage);

    const timer = RM ? 0 : window.setInterval(() => {
      if (!paused && visible && !document.hidden) { tgt -= STEP; setLabel(); }
    }, 4800);

    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      const now = performance.now();
      const k = RM ? 1 : Math.min((now - t0) / 1700, 1);
      const e = 1 - Math.pow(1 - k, 3);
      cur += (tgt - cur) * 0.09;
      ring.rotation.y = cur + (1 - e) * Math.PI * 1.2;
      const rxTarget = RM ? 0 : py * 0.07 + Math.min(window.scrollY / 700, 1) * 0.28;
      ring.rotation.x += (rxTarget - ring.rotation.x) * 0.06;
      ring.scale.setScalar(0.45 + 0.55 * e);
      camera.position.x += ((RM ? 0 : px * 0.7) - camera.position.x) * 0.05;
      camera.lookAt(0, 0, 0);
      if (!RM) {
        pts.rotation.y += 0.0013;
        pts.position.y = Math.sin(now / 2600) * 0.35;
      }
      meshes.forEach((m) => {
        const f = Math.cos(m.userData.a + ring.rotation.y);
        m.scale.setScalar(0.8 + 0.2 * Math.max(0, f));
        (m.material as THREE.MeshBasicMaterial).opacity = 0.3 + 0.7 * ((f + 1) / 2);
        m.position.y = RM ? 0 : Math.sin(now / 950 + m.userData.i * 1.4) * 0.13;
      });
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      if (timer) clearInterval(timer);
      clearTimeout(resumeTimer);
      ro.disconnect();
      io.disconnect();
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [projects]);

  if (noGL) {
    return (
      <div className="g3d-wrap">
        <div className="absolute inset-0 flex gap-4 overflow-x-auto p-6 items-center pointer-events-auto">
          {projects.map((p) => (
            <img key={p.name} src={p.src} alt={p.name} className="h-64 rounded-xl" loading="lazy" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="g3d-wrap">
      <div
        ref={stageRef}
        className="g3d-stage focus-visible:outline-2 focus-visible:outline-[#F97316] focus-visible:outline-offset-[-4px]"
        tabIndex={0}
        role="group"
        aria-label="3D gallery of Shopify store projects. Drag or use the arrow keys to rotate."
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") goRef.current(1);
          if (e.key === "ArrowLeft") goRef.current(-1);
        }}
      />
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-auto z-[3] w-max max-w-[calc(100%-48px)]">
        <div
          className="flex items-center gap-3 max-w-[320px] rounded-2xl border border-[#243845] bg-[#0B151D]/85 backdrop-blur py-2.5 px-3.5 text-[#E8EFEC]"
          aria-live="polite"
        >
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => goRef.current(-1)}
            className="size-9 shrink-0 rounded-lg border border-[#2D4452] bg-[#14232E] text-lg hover:border-orange-500 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F97316] focus-visible:outline-offset-2"
          >
            &#8249;
          </button>
          <div className="min-w-0">
            <b className="block text-sm font-extrabold truncate">{projects[idx]?.name}</b>
            <span className="block text-xs text-[#9FB0B5] truncate">{projects[idx]?.type}</span>
          </div>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => goRef.current(1)}
            className="size-9 shrink-0 rounded-lg border border-[#2D4452] bg-[#14232E] text-lg hover:border-orange-500 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F97316] focus-visible:outline-offset-2"
          >
            &#8250;
          </button>
        </div>
      </div>
    </div>
  );
}
