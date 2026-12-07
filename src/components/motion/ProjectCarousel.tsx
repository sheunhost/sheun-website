import { useEffect, useRef, useState } from "react";

type P = { name: string; type: string; src: string };

export default function ProjectCarousel({ projects }: { projects: P[] }) {
  const N = projects.length;
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const holdUntil = useRef(0);
  const startX = useRef<number | null>(null);

  const go = (d: number) => {
    if (!N) return;
    setActive((a) => (((a + d) % N) + N) % N);
  };

  useEffect(() => {
    if (!N || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = true;
    const io = new IntersectionObserver(
      (e) => {
        visible = e[0].isIntersecting;
      },
      { threshold: 0.3 }
    );
    if (rootRef.current) io.observe(rootRef.current);
    const id = window.setInterval(() => {
      if (!visible || document.hidden || Date.now() < holdUntil.current) return;
      go(1);
    }, 3200);
    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, [N]);

  const onDown = (e: React.PointerEvent) => {
    startX.current = e.clientX;
    holdUntil.current = Date.now() + 6000;
  };
  const onUp = (e: React.PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  if (!N) return null;

  return (
    <div>
      <div
        ref={rootRef}
        className="pcar"
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={() => (startX.current = null)}
        role="region"
        aria-label="Recent Shopify store designs"
      >
        {projects.map((p, i) => {
          let off = (i - active + N) % N;
          if (off > N / 2) off -= N;
          const abs = Math.abs(off);
          return (
            <figure
              key={p.name}
              className="pcar-item"
              data-active={off === 0}
              onClick={() => {
                if (off !== 0) {
                  holdUntil.current = Date.now() + 6000;
                  go(off);
                }
              }}
              style={{
                transform: `translateX(calc(${off} * (var(--cw) + 14px))) scale(${off === 0 ? 1 : 0.8})`,
                opacity: abs === 0 ? 1 : abs === 1 ? 0.55 : 0,
                zIndex: 3 - abs,
                pointerEvents: abs <= 1 ? "auto" : "none",
              }}
            >
              <img
                src={p.src}
                alt={`${p.name} Shopify store homepage`}
                width={760}
                height={500}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
              />
              <figcaption>
                <b>{p.name}</b>
                <span>{p.type}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
      <div className="pcar-dots">
        {projects.map((p, i) => (
          <button
            type="button"
            key={p.name}
            aria-label={`Show ${p.name}`}
            aria-current={active === i}
            className={active === i ? "on" : ""}
            onClick={() => {
              holdUntil.current = Date.now() + 6000;
              setActive(i);
            }}
          />
        ))}
      </div>
    </div>
  );
}
