import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface FramePreviewProps {
  /** 当前进度 0-100 */
  progress: number;
  /** 缩略图数量 */
  frames?: number;
  className?: string;
}

/**
 * 在"渲染中"或"渲染完成"时显示的帧预览。
 * 用 CSS 绘制抽象的画面（用进度变化时闪烁的方块）来模拟"已生成的关键帧"。
 */
export default function FramePreview({
  progress,
  frames = 6,
  className,
}: FramePreviewProps) {
  const completed = Math.floor((progress / 100) * frames);
  return (
    <div
      className={cn(
        "grid grid-cols-3 gap-3 md:grid-cols-6",
        className,
      )}
    >
      {Array.from({ length: frames }).map((_, i) => {
        const done = i < completed;
        const current = i === completed;
        return <Frame key={i} done={done} current={current} index={i} />;
      })}
    </div>
  );
}

function Frame({
  done,
  current,
  index,
}: {
  done: boolean;
  current: boolean;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!current || !ref.current) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = ((now - start) / 1100) % 1;
      const el = ref.current;
      if (el) el.style.setProperty("--p", String(p));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [current]);

  return (
    <div
      ref={ref}
      className={cn(
        "relative aspect-[3/4] overflow-hidden rounded-chunk border",
        done
          ? "border-signal/60 bg-ink-700"
          : current
            ? "border-signal/40 bg-ink-800"
            : "border-bone-700/40 bg-ink-900",
      )}
      style={{ ["--p" as never]: 0 }}
    >
      {/* Scan line for the current frame */}
      {current && (
        <div
          className="pointer-events-none absolute left-0 right-0 h-px bg-signal"
          style={{
            top: `calc(var(--p, 0) * 100%)`,
            boxShadow: "0 0 8px #E8FF8B",
          }}
        />
      )}
      <div className="absolute inset-0 grid place-items-center">
        <div
          className={cn(
            "font-mono text-2xs uppercase tracking-[0.18em]",
            done ? "text-signal" : current ? "text-bone-200" : "text-bone-600",
          )}
        >
          {done ? "FRAME" : current ? "RENDERING" : "QUEUED"}
        </div>
      </div>
      <div className="absolute left-2 top-2 font-mono text-[10px] text-bone-500">
        F{index.toString().padStart(2, "0")}
      </div>
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 4px)",
        }}
      />
    </div>
  );
}
