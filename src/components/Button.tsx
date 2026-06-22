import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "ghost" | "coral" | "dark";
type Size = "sm" | "md" | "lg";

const sizeMap: Record<Size, string> = {
  sm: "h-8 px-3 text-[11px] sm:h-9 sm:px-4 sm:text-xs",
  md: "h-10 px-4 text-xs sm:h-11 sm:px-5 sm:text-sm",
  lg: "h-12 px-5 text-sm sm:h-14 sm:px-7 sm:text-base",
};

const variantMap: Record<Variant, string> = {
  primary: "bg-signal text-ink-900 hover:bg-signal-300",
  ghost:
    "bg-transparent text-bone-100 border border-bone-600 hover:border-signal hover:text-signal",
  coral: "bg-coral text-ink-900 hover:bg-coral-400",
  dark: "bg-ink-700 text-bone-100 hover:bg-ink-600",
};

const baseClass =
  "group inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-pill font-mono uppercase tracking-[0.14em] sm:tracking-[0.18em] transition focus-ring whitespace-nowrap max-w-full";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps =
  | (CommonProps & { to: string })
  | (CommonProps &
      Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
        to?: undefined;
      });

export default function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    withArrow,
    fullWidth,
    className,
    children,
  } = props;
  const cls = cn(
    baseClass,
    sizeMap[size],
    variantMap[variant],
    fullWidth && "w-full",
    className,
  );

  const inner = (
    <>
      <span className="truncate">{children}</span>
      {withArrow && (
        <ArrowRight
          className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
          aria-hidden
        />
      )}
    </>
  );

  // 链接分支
  if ("to" in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={cls}>
        {inner}
      </Link>
    );
  }

  // 按钮分支
  const buttonProps = props as CommonProps &
    React.ButtonHTMLAttributes<HTMLButtonElement>;
  const {
    variant: _v,
    size: _s,
    withArrow: _w,
    fullWidth: _f,
    className: _c,
    children: _ch,
    ...rest
  } = buttonProps;
  void _v;
  void _s;
  void _w;
  void _f;
  void _c;
  void _ch;
  return (
    <button {...rest} className={cls}>
      {inner}
    </button>
  );
}
