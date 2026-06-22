import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Home, Users, Wand2, LayoutDashboard, BookOpen, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "首页", code: "00" },
  { to: "/personas", label: "形象库", code: "01" },
  { to: "/studio", label: "工作台", code: "02" },
  { to: "/dashboard", label: "仪表盘", code: "03" },
  { to: "/manifesto", label: "宣言", code: "04" },
];

const bottomTabs = [
  { to: "/", label: "首页", Icon: Home },
  { to: "/personas", label: "形象", Icon: Users },
  { to: "/studio", label: "创作", Icon: Wand2 },
  { to: "/dashboard", label: "我的", Icon: LayoutDashboard },
  { to: "/manifesto", label: "关于", Icon: BookOpen },
];

function isActive(path: string, pathname: string) {
  return path === "/" ? pathname === "/" : pathname.startsWith(path);
}

export default function TopNav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 noise-overlay">
        {/* Main nav bar */}
        <div className="border-b border-bone-700/40 bg-ink-900/85 backdrop-blur-md">
          <div className="mx-auto flex h-14 items-center justify-between px-4 sm:h-16 sm:px-6">
            {/* Logo */}
            <NavLink
              to="/"
              className="flex items-center gap-2.5 focus-ring rounded-md"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-signal text-ink-900 font-display text-lg font-bold">
                Æ
              </div>
              <div className="hidden sm:flex flex-col leading-none">
                <span className="font-display text-sm sm:text-base font-semibold tracking-tight text-bone-100">
                  Aether Persona
                </span>
                <span className="hidden lg:block font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-bone-500">
                  AI · Digital Human · v0.6
                </span>
              </div>
            </NavLink>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {navItems.map((it) => (
                <NavLink
                  key={it.to}
                  to={it.to}
                  className={cn(
                    "group relative flex items-center gap-2 rounded-pill px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] transition focus-ring",
                    isActive(it.to, location.pathname)
                      ? "text-ink-900"
                      : "text-bone-300 hover:text-bone-100",
                  )}
                >
                  <span
                    className={cn(
                      "absolute inset-0 -z-0 rounded-pill transition",
                      isActive(it.to, location.pathname)
                        ? "bg-signal"
                        : "bg-transparent group-hover:bg-ink-700",
                    )}
                  />
                  <span className="relative text-[10px] tracking-[0.18em] opacity-60">
                    {it.code}
                  </span>
                  <span className="relative">{it.label}</span>
                </NavLink>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Desktop status */}
              <div className="hidden xl:flex items-center gap-2 rounded-pill border border-bone-700/50 px-2.5 py-1.5">
                <span className="h-1.5 w-1.5 animate-blink rounded-full bg-signal" />
                <span className="font-mono text-2xs uppercase tracking-[0.22em] text-bone-300">
                  System Online
                </span>
              </div>

              {/* CTA */}
              <NavLink
                to="/studio"
                className="flex items-center gap-1.5 sm:gap-2 rounded-pill bg-coral px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] text-ink-900 transition focus-ring hover:bg-coral-400 whitespace-nowrap"
              >
                <span className="hidden sm:inline">Start</span>
                <span className="sm:hidden">创作</span>
                <span aria-hidden>→</span>
              </NavLink>

              {/* Mobile hamburger */}
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                className="flex lg:hidden items-center justify-center h-9 w-9 rounded-pill border border-bone-700/60 text-bone-300 hover:border-signal hover:text-signal transition"
                aria-label="菜单"
              >
                {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop info bar */}
        <div className="hidden border-b border-bone-700/30 bg-ink-800/50 backdrop-blur xl:block">
          <div className="mx-auto flex max-w-[1480px] items-center justify-between px-6 h-7 font-mono text-2xs uppercase tracking-[0.24em] text-bone-500">
            <div className="flex items-center gap-6">
              <span>2026 · 06 · 22</span>
              <span className="text-bone-600">/</span>
              <span>SHA · 0x4F · 2A · 9C</span>
              <span className="text-bone-600">/</span>
              <span>32 languages</span>
            </div>
            <div className="flex items-center gap-6">
              <span>Latency 84ms</span>
              <span className="text-bone-600">/</span>
              <span className="text-signal">Live · 1,284 sessions</span>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer overlay */}
      {open && (
        <div
          className="fixed inset-0 z-[60] bg-ink-950/80 backdrop-blur-sm lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed bottom-0 left-0 right-0 z-[70] rounded-t-2xl border-t border-bone-700/60 bg-ink-800 shadow-2xl transition-transform duration-300 lg:hidden",
          open ? "translate-y-0" : "translate-y-full",
        )}
      >
        <div className="flex h-px items-center justify-center">
          <div className="h-1 w-10 rounded-full bg-bone-700" />
        </div>
        <nav className="flex items-stretch justify-around py-2 pb-6">
          {bottomTabs.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              onClick={() => setOpen(false)}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition focus-ring",
                isActive(tab.to, location.pathname)
                  ? "text-signal"
                  : "text-bone-400 hover:text-bone-100",
              )}
            >
              <tab.Icon
                className="h-5 w-5"
                strokeWidth={isActive(tab.to, location.pathname) ? 2 : 1.5}
              />
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                {tab.label}
              </span>
            </NavLink>
          ))}
        </nav>
      </div>
    </>
  );
}
