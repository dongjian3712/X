import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { type Persona } from "@/data/personas";
import PersonaAvatar from "@/components/PersonaAvatar";

interface PersonaCardProps {
  persona: Persona;
  onClick?: () => void;
  className?: string;
}

export default function PersonaCard({
  persona,
  onClick,
  className,
}: PersonaCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group relative flex w-full flex-col gap-4 rounded-card border border-bone-700/40 bg-ink-800 p-4 text-left transition focus-ring",
        "hover:-translate-y-1 hover:border-signal/60 hover:bg-ink-700",
        className,
      )}
    >
      {persona.hot && (
        <div className="absolute right-3 top-3 z-20 flex items-center gap-1 rounded-pill bg-coral/95 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-900">
          <span className="h-1.5 w-1.5 animate-blink rounded-full bg-ink-900" />
          Hot
        </div>
      )}
      <div className="relative mx-auto">
        <PersonaAvatar persona={persona} size="md" />
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-bone-100">
            {persona.name}
          </h3>
          <div className="flex items-center gap-1 text-signal">
            <Star className="h-3.5 w-3.5 fill-signal" />
            <span className="font-mono text-xs">{persona.rating.toFixed(1)}</span>
          </div>
        </div>
        <div className="font-mono text-2xs uppercase tracking-[0.18em] text-bone-500">
          {persona.style} · {persona.gender} · {persona.age}
        </div>
        <p className="line-clamp-2 text-sm text-bone-400">{persona.bio}</p>
        <div className="mt-1 flex flex-wrap gap-1.5">
          {persona.tags.map((t) => (
            <span
              key={t}
              className="rounded-chunk border border-bone-700/40 bg-ink-900 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-bone-400"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}
