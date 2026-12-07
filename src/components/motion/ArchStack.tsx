import { useEffect, useRef, useState, type CSSProperties } from "react";

export type Pillar = { key: string; title: string; description: string; points: string[] };

export default function ArchStack({
  pillars,
  darkSurface = false
}: {
  pillars: Pillar[];
  darkSurface?: boolean;
}) {
  const [on, setOn] = useState(0);
  const stackRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const scene = sceneRef.current;
    const stack = stackRef.current;
    if (!scene || !stack) return;
    const move = (e: PointerEvent) => {
      const r = scene.getBoundingClientRect();
      stack.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 50}deg`);
    };
    scene.addEventListener("pointermove", move);
    return () => scene.removeEventListener("pointermove", move);
  }, []);

  const safeIdx = Math.min(on, Math.max(0, pillars.length - 1));
  const p = pillars[safeIdx];
  if (!p) return null;

  return (
    <div className="grid gap-12 md:grid-cols-2 items-center">
      <div>
        <div role="tablist" className="flex flex-col gap-2.5">
          {pillars.map((x, i) => (
            <button
              type="button"
              key={x.key}
              role="tab"
              aria-selected={safeIdx === i}
              onClick={() => setOn(i)}
              className={`text-left rounded-xl border px-4 py-4 font-bold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F97316] focus-visible:outline-offset-2 ${
                safeIdx === i
                  ? "border-[#F97316] bg-[#12212c] text-white"
                  : darkSurface
                  ? "border-[#243845] bg-[#0d161e]/80 text-[#E8EFEC] hover:border-[#F97316]/60"
                  : "border-slate-300 dark:border-[#243845] bg-white/80 dark:bg-[#0d161e]/80 text-[#101015] dark:text-[#E8EFEC] hover:border-[#F97316]/60"
              }`}
            >
              {x.title}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="mt-6">
          <h3 className={`text-2xl font-extrabold leading-tight mb-2 ${darkSurface ? "text-[#F9FAFB]" : "text-[#101015] dark:text-[#F9FAFB]"}`}>
            {p.title}
          </h3>
          <p className={`mb-3 leading-relaxed ${darkSurface ? "text-[#F9FAFB]/85" : "text-[#52525B] dark:text-[#F9FAFB]/85"}`}>
            {p.description}
          </p>
          <ul className={`list-disc pl-5 space-y-1.5 ${darkSurface ? "text-[#F9FAFB]/90" : "text-[#334155] dark:text-[#F9FAFB]/90"}`}>
            {p.points.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </div>

      <div ref={sceneRef} className="arch-scene" aria-hidden="true">
        <div ref={stackRef} className="arch-stack">
          {pillars.map((x, i) => (
            <div
              key={x.key}
              className="arch-slab"
              data-on={safeIdx === i}
              style={{ transform: `translateZ(${i * 72 + (safeIdx === i ? 44 : 0)}px)`, "--j": i } as CSSProperties}
            >
              {x.title}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
