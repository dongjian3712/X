import { cn } from "@/lib/utils";

interface StepIndicatorProps {
  steps: { id: number; label: string; code: string }[];
  current: number;
  onJump?: (id: number) => void;
}

export default function StepIndicator({
  steps,
  current,
  onJump,
}: StepIndicatorProps) {
  return (
    <ol className="flex w-full items-center gap-2 md:gap-4">
      {steps.map((s, i) => {
        const active = current === s.id;
        const done = current > s.id;
        return (
          <li
            key={s.id}
            className="flex flex-1 items-center gap-3"
            aria-current={active ? "step" : undefined}
          >
            <button
              type="button"
              onClick={() => onJump?.(s.id)}
              className={cn(
                "group flex items-center gap-3 focus-ring rounded-full",
              )}
            >
              <span
                className={cn(
                  "grid h-9 w-9 place-items-center rounded-full border font-mono text-xs transition",
                  active &&
                    "border-signal bg-signal text-ink-900",
                  done && "border-signal/60 bg-ink-700 text-signal",
                  !active &&
                    !done &&
                    "border-bone-700 bg-ink-800 text-bone-400",
                )}
              >
                {done ? "✓" : s.code}
              </span>
              <div className="hidden text-left md:block">
                <div
                  className={cn(
                    "font-mono text-2xs uppercase tracking-[0.22em]",
                    active ? "text-signal" : "text-bone-500",
                  )}
                >
                  Step {s.id.toString().padStart(2, "0")}
                </div>
                <div
                  className={cn(
                    "font-display text-sm font-medium",
                    active ? "text-bone-100" : "text-bone-400",
                  )}
                >
                  {s.label}
                </div>
              </div>
            </button>
            {i < steps.length - 1 && (
              <div className="relative h-px flex-1 overflow-hidden bg-bone-700/50">
                <div
                  className={cn(
                    "absolute inset-y-0 left-0 transition-all",
                    done ? "w-full bg-signal" : "w-0",
                  )}
                />
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
