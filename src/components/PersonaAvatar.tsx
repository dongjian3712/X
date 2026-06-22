import { cn } from "@/lib/utils";
import type { Persona } from "@/data/personas";

interface PersonaAvatarProps {
  persona: Persona;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  showLabel?: boolean;
  showNoise?: boolean;
}

const sizeMap: Record<NonNullable<PersonaAvatarProps["size"]>, string> = {
  sm: "h-16 w-12 text-xl",
  md: "h-28 w-20 text-3xl",
  lg: "h-56 w-40 text-6xl",
  xl: "h-80 w-60 text-7xl",
};

/**
 * PersonaAvatar 是一个用纯 CSS 渐变 + 装饰几何 + 噪点纹理"伪装"出数字人形象
 * 的组件。它没有使用任何位图，所有视觉效果都是用 CSS / SVG 拼接出来。
 */
export default function PersonaAvatar({
  persona,
  size = "md",
  className,
  showLabel = false,
  showNoise = true,
}: PersonaAvatarProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-card",
        sizeMap[size],
        className,
      )}
      style={{ backgroundImage: persona.gradient }}
    >
      <ShapeDecor shape={persona.shape} accent={persona.accent} />
      <InitialMark initial={persona.initial} accent={persona.accent} />
      {showNoise && <NoiseLayer />}
      <BottomMeta index={persona.index} accent={persona.accent} />
      {showLabel && (
        <div className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-ink-950/90 to-transparent p-3">
          <div className="font-display text-base font-semibold text-bone-100">
            {persona.name}
          </div>
          <div className="font-mono text-2xs uppercase tracking-[0.18em] text-bone-400">
            {persona.style} · {persona.languages[0]}
          </div>
        </div>
      )}
    </div>
  );
}

function ShapeDecor({
  shape,
  accent,
}: {
  shape: Persona["shape"];
  accent: string;
}) {
  return (
    <div className="absolute inset-0 z-0">
      {shape === "orbit" && <Orbit accent={accent} />}
      {shape === "prism" && <Prism accent={accent} />}
      {shape === "split" && <Split accent={accent} />}
      {shape === "halo" && <Halo accent={accent} />}
      {shape === "stripe" && <StripeLayer accent={accent} />}
      {shape === "mesh" && <Mesh accent={accent} />}
      {shape === "blot" && <Blot accent={accent} />}
      {shape === "tape" && <Tape accent={accent} />}
    </div>
  );
}

function InitialMark({ initial, accent }: { initial: string; accent: string }) {
  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center">
      <div
        className="font-display font-light leading-none"
        style={{ color: accent, opacity: 0.92 }}
      >
        {initial}
      </div>
    </div>
  );
}

function NoiseLayer() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-20 mix-blend-overlay opacity-30"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.7 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
      }}
    />
  );
}

function BottomMeta({ index, accent }: { index: string; accent: string }) {
  return (
    <div className="absolute right-2 top-2 z-30 font-mono text-[10px] uppercase tracking-[0.18em] text-bone-100/70 mix-blend-difference">
      P·{index}
    </div>
  );
  void accent;
}

/* ---------- Decorative shape primitives ---------- */
function Orbit({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 100 140" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <radialGradient id="orbitGlow" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.45" />
          <stop offset="60%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="80" rx="48" ry="14" fill="none" stroke={accent} strokeOpacity="0.4" strokeWidth="0.5" />
      <ellipse cx="50" cy="80" rx="40" ry="11" fill="none" stroke={accent} strokeOpacity="0.25" strokeWidth="0.5" />
      <ellipse cx="50" cy="80" rx="60" ry="6" fill="url(#orbitGlow)" />
      <circle cx="80" cy="78" r="1.5" fill={accent} />
    </svg>
  );
}

function Prism({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 100 140" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <polygon points="50,20 90,110 10,110" fill="none" stroke={accent} strokeOpacity="0.6" strokeWidth="0.6" />
      <polygon points="50,40 76,100 24,100" fill={accent} fillOpacity="0.08" />
      <line x1="20" y1="110" x2="80" y2="110" stroke={accent} strokeOpacity="0.5" strokeWidth="0.5" />
    </svg>
  );
}

function Split({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 100 140" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect x="0" y="0" width="50" height="140" fill={accent} fillOpacity="0.18" />
      <rect x="0" y="0" width="50" height="140" fill="url(#splitNoise)" />
      <line x1="50" y1="0" x2="50" y2="140" stroke={accent} strokeOpacity="0.6" strokeWidth="0.4" />
    </svg>
  );
}

function Halo({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 100 140" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <circle cx="50" cy="62" r="28" fill="none" stroke={accent} strokeOpacity="0.4" strokeWidth="0.4" />
      <circle cx="50" cy="62" r="36" fill="none" stroke={accent} strokeOpacity="0.18" strokeWidth="0.4" />
      <circle cx="50" cy="62" r="20" fill={accent} fillOpacity="0.08" />
    </svg>
  );
}

function StripeLayer({ accent }: { accent: string }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        backgroundImage: `repeating-linear-gradient(135deg, ${accent}33 0 1px, transparent 1px 8px)`,
      }}
    />
  );
}

function Mesh({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 100 140" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <radialGradient id="mesh1" cx="20%" cy="30%" r="60%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.5" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="mesh2" cx="80%" cy="80%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="100" height="140" fill="url(#mesh1)" />
      <rect width="100" height="140" fill="url(#mesh2)" />
    </svg>
  );
}

function Blot({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 100 140" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <radialGradient id="blot1" cx="40%" cy="50%" r="60%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.55" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="40" cy="60" rx="40" ry="46" fill="url(#blot1)" />
      <ellipse cx="70" cy="90" rx="22" ry="18" fill={accent} fillOpacity="0.12" />
    </svg>
  );
}

function Tape({ accent }: { accent: string }) {
  return (
    <div className="absolute inset-0">
      <div
        className="absolute -left-2 right-6 top-8 h-3 rotate-[-6deg]"
        style={{ backgroundColor: accent, opacity: 0.7 }}
      />
      <div
        className="absolute left-6 right-2 top-16 h-2 rotate-[3deg]"
        style={{ backgroundColor: accent, opacity: 0.5 }}
      />
    </div>
  );
}
