import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const items = [
  { to: "/", label: "Home", code: "00", zh: "首页" },
  { to: "/personas", label: "Personas", code: "01", zh: "形象库" },
  { to: "/studio", label: "Studio", code: "02", zh: "工作台" },
  { to: "/dashboard", label: "Dashboard", code: "03", zh: "仪表盘" },
  { to: "/manifesto", label: "Manifesto", code: "04", zh: "宣言" },
];

export default function TopNav() {
  const location = useLocation();
  return (
    <header className="fixed top-0 left-0 right-0 z-50 noise-overlay">
      <div className="border-b border-bone-700/40 bg-ink-900/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1480px] items-center justify-between px-6">
          <NavLink to="/" className="group flex items-center gap-3 focus-ring rounded-md">
            <div className="relative h-8 w-8 overflow-hidden rounded-md bg-signal text-ink-900">
              <div className="absolute inset-0 grid place-items-center font-display text-lg font-bold">
                Æ
              </div>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-base font-semibold tracking-tight text-bone-100">
                Aether Persona
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone-500">
                AI · Digital Human · v0.6
              </span>
            </div>
          </NavLink>

          <nav className="hidden items-center gap-1 md:flex">
            {items.map((it) => {
              const active =
                it.to === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(it.to);
              return (
                <NavLink
                  key={it.to}
                  to={it.to}
                  className={cn(
                    "group relative flex items-center gap-2 rounded-pill px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition focus-ring",
                    active
                      ? "text-ink-900"
                      : "text-bone-300 hover:text-bone-100",
                  )}
                >
                  <span
                    className={cn(
                      "absolute inset-0 -z-0 rounded-pill transition",
                      active ? "bg-signal" : "bg-transparent group-hover:bg-ink-700",
                    )}
                  />
                  <span className="relative font-mono text-[10px] tracking-[0.18em] opacity-70">
                    {it.code}
                  </span>
                  <span className="relative">{it.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-pill border border-bone-700/50 px-3 py-1.5 sm:flex">
              <span className="h-1.5 w-1.5 animate-blink rounded-full bg-signal" />
              <span className="font-mono text-2xs uppercase tracking-[0.22em] text-bone-300">
                System Online
              </span>
            </div>
            <NavLink
              to="/studio"
              className="group relative inline-flex items-center gap-2 rounded-pill bg-coral px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-ink-900 transition focus-ring hover:bg-coral-400"
            >
              <span>Start Creating</span>
              <span aria-hidden>→</span>
            </NavLink>
          </div>
        </div>
      </div>
      {/* Decorative sub-bar */}
      <div className="hidden h-7 items-center border-b border-bone-700/30 bg-ink-800/60 backdrop-blur md:flex">
        <div className="mx-auto flex w-full max-w-[1480px] items-center justify-between px-6 font-mono text-2xs uppercase tracking-[0.24em] text-bone-500">
          <div className="flex items-center gap-6">
            <span>2026 · 06 · 22</span>
            <span className="text-bone-600">/</span>
            <span>SHA · 0x4F · 2A · 9C</span>
            <span className="text-bone-600">/</span>
            <span>32 languages</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-bone-500">Latency 84ms</span>
            <span className="text-bone-600">/</span>
            <span className="text-signal">Live · 1,284 sessions</span>
          </div>
        </div>
      </div>
    </header>
  );
}
