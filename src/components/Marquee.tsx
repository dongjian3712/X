interface MarqueeProps {
  items: string[];
  speed?: "slow" | "normal" | "fast";
  separator?: string;
  accent?: string;
}

export default function Marquee({
  items,
  speed = "normal",
  separator = "✦",
  accent = "#E8FF8B",
}: MarqueeProps) {
  const duration =
    speed === "slow" ? "60s" : speed === "fast" ? "20s" : "36s";

  // 重复一次以实现无缝循环
  const repeated = [...items, ...items];

  return (
    <div
      className="relative overflow-hidden border-y border-bone-700/40 bg-ink-900 py-3"
      style={{ ["--marquee-duration" as never]: duration }}
    >
      <div
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
        style={{
          animation: `marquee ${duration} linear infinite`,
        }}
      >
        {repeated.map((it, i) => (
          <div key={i} className="flex items-center gap-8 font-mono text-xs uppercase tracking-[0.24em] text-bone-300">
            <span style={{ color: accent }}>{it}</span>
            <span className="text-bone-600">{separator}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
