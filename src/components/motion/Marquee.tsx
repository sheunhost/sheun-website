export default function Marquee({ items }: { items: string[] }) {
  const row = items.map((t) => (
    <span className="mq-item" key={t}>{t}</span>
  ));
  return (
    <div className="mq-wrap text-[#101015] dark:text-[#F9FAFB]" aria-hidden="true">
      <div className="mq-track">
        {row}
        {items.map((t) => (
          <span className="mq-item" key={t + "-2"}>{t}</span>
        ))}
      </div>
    </div>
  );
}
