import { cn } from "@/lib/utils";

interface ChipProps {
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  size?: "sm" | "md";
  className?: string;
}

export default function Chip({
  active,
  onClick,
  children,
  size = "sm",
  className,
}: ChipProps) {
  const sizes = {
    sm: "h-8 px-3 text-xs",
    md: "h-10 px-4 text-sm",
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-pill border font-mono uppercase tracking-[0.18em] transition focus-ring",
        sizes[size],
        active
          ? "border-signal bg-signal text-ink-900"
          : "border-bone-700/60 bg-ink-800 text-bone-300 hover:border-bone-500 hover:text-bone-100",
        className,
      )}
    >
      {children}
    </button>
  );
}
