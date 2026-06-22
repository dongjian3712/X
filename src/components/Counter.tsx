import { cn } from "@/lib/utils";

interface CounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  className?: string;
  decimals?: number;
}

export default function Counter({
  value,
  suffix = "",
  prefix = "",
  label,
  className,
  decimals = 0,
}: CounterProps) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div className="font-mono text-2xs uppercase tracking-[0.22em] text-bone-500">
        {label}
      </div>
      <div className="flex items-baseline gap-1 font-display font-light leading-none text-bone-100">
        <span className="text-5xl md:text-6xl">
          {prefix}
          {value.toLocaleString("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          })}
        </span>
        {suffix && (
          <span className="font-mono text-base text-bone-400">{suffix}</span>
        )}
      </div>
    </div>
  );
}
