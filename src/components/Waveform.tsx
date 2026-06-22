import { useMemo } from "react";
import { cn } from "@/lib/utils";

interface WaveformProps {
  /** 文本长度，用于决定波形密度 */
  textLength?: number;
  /** 标记哪个区段是当前播放区 */
  progress?: number;
  className?: string;
  height?: number;
  seed?: number;
}

function pseudoRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/**
 * 模拟语音波形。每次生成都是确定的（基于 seed），
 * 适合用于"装饰性"展示而非真实音频。
 */
export default function Waveform({
  textLength = 0,
  progress = 0,
  className,
  height = 80,
  seed = 42,
}: WaveformProps) {
  const points = useMemo(() => {
    const rand = pseudoRandom(seed + textLength);
    const count = Math.max(64, Math.min(220, Math.floor(textLength * 1.4) + 80));
    return Array.from({ length: count }).map((_, i) => {
      const x = i / (count - 1);
      const t = x * Math.PI * 6;
      const y =
        0.5 +
        0.42 * Math.sin(t + rand() * Math.PI) *
          (0.4 + rand() * 0.6) +
        (rand() - 0.5) * 0.06;
      const clamped = Math.max(0.05, Math.min(0.96, y));
      return { x, y: clamped };
    });
  }, [seed, textLength]);

  const W = 1000;
  const H = height;

  return (
    <div className={cn("relative w-full", className)} style={{ height }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="wf-bar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E8FF8B" />
            <stop offset="100%" stopColor="#9DCB1A" />
          </linearGradient>
          <linearGradient id="wf-bar-dim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3D3D47" />
            <stop offset="100%" stopColor="#23232A" />
          </linearGradient>
        </defs>
        {points.map((p, i) => {
          const x = p.x * W;
          const barH = p.y * H;
          const y = (H - barH) / 2;
          const isPlayed = p.x <= progress;
          return (
            <rect
              key={i}
              x={x - 1.5}
              y={y}
              width={3}
              height={barH}
              rx={1.5}
              fill={isPlayed ? "url(#wf-bar)" : "url(#wf-bar-dim)"}
            />
          );
        })}
      </svg>
    </div>
  );
}
