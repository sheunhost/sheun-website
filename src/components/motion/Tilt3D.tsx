import { useRef, type ReactNode } from "react";

export default function Tilt3D({ children, className = "", max = 10 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const ok = () =>
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    window.matchMedia("(hover: hover)").matches;

  const onMove = (e: React.PointerEvent) => {
    if (!ok() || !ref.current) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${x * max}deg`);
    el.style.setProperty("--rx", `${-y * max}deg`);
    el.style.boxShadow = "0 30px 50px -24px rgba(0,0,0,.55)";
  };
  const onLeave = () => {
    if (!ref.current) return;
    const el = ref.current;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.boxShadow = "";
  };

  return (
    <div className="tilt-parent h-full">
      <div ref={ref} className={`tilt h-full ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
        {children}
      </div>
    </div>
  );
}
