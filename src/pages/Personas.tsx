import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, SlidersHorizontal, X, Play, Star } from "lucide-react";
import AppShell from "@/layouts/AppShell";
import Chip from "@/components/Chip";
import PersonaCard from "@/components/PersonaCard";
import PersonaAvatar from "@/components/PersonaAvatar";
import Button from "@/components/Button";
import {
  allAges,
  allGenders,
  allLanguages,
  allStyles,
  personas,
  type Persona,
} from "@/data/personas";
import { cn } from "@/lib/utils";

type SortKey = "推荐" | "评分" | "新增";

export default function Personas() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedGenders, setSelectedGenders] = useState<string[]>([]);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [selectedLangs, setSelectedLangs] = useState<string[]>([]);
  const [selectedAges, setSelectedAges] = useState<string[]>([]);
  const [sort, setSort] = useState<SortKey>("推荐");
  const [open, setOpen] = useState<Persona | null>(null);

  const filtered = useMemo(() => {
    const r = personas.filter((p) => {
      if (search && !`${p.name}${p.bio}${p.style}${p.tags.join(" ")}`.toLowerCase().includes(search.toLowerCase()))
        return false;
      if (selectedGenders.length && !selectedGenders.includes(p.gender))
        return false;
      if (selectedStyles.length && !selectedStyles.includes(p.style))
        return false;
      if (selectedAges.length && !selectedAges.includes(p.age)) return false;
      if (selectedLangs.length && !p.languages.some((l) => selectedLangs.includes(l)))
        return false;
      return true;
    });
    if (sort === "评分") r.sort((a, b) => b.rating - a.rating);
    if (sort === "新增") r.sort((a, b) => Number(b.id.slice(-2)) - Number(a.id.slice(-2)));
    return r;
  }, [search, selectedGenders, selectedStyles, selectedLangs, selectedAges, sort]);

  const toggle = (list: string[], v: string) =>
    list.includes(v) ? list.filter((x) => x !== v) : [...list, v];

  const reset = () => {
    setSelectedGenders([]);
    setSelectedStyles([]);
    setSelectedLangs([]);
    setSelectedAges([]);
    setSearch("");
  };

  const activeCount =
    selectedGenders.length +
    selectedStyles.length +
    selectedLangs.length +
    selectedAges.length +
    (search ? 1 : 0);

  return (
    <AppShell>
      <section className="relative">
        <div className="absolute inset-0 -z-10 grid-bg-fine opacity-40" />
        <div className="mx-auto max-w-[1480px] px-6 pt-12 md:pt-16">
          {/* Header */}
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-3 font-mono text-2xs uppercase tracking-[0.24em] text-bone-500">
                <span className="text-signal">01</span>
                <span className="h-px w-6 bg-bone-500" />
                Personas · 数字人形象库
              </div>
              <h1 className="mt-6 font-display text-display-lg font-light leading-[0.95] tracking-tight text-bone-100 text-balance">
                126 位超写实形象，
                <br />
                <span className="text-signal">总有一位和你同频</span>。
              </h1>
            </div>
            <div className="flex items-center gap-3 font-mono text-2xs uppercase tracking-[0.18em] text-bone-500">
              <span>{filtered.length} / {personas.length} matched</span>
              <span className="h-px w-6 bg-bone-500" />
              <span className="text-signal">All available</span>
            </div>
          </div>

          {/* Filter bar */}
          <div className="sticky top-[112px] z-30 mt-12 rounded-card border border-bone-700/40 bg-ink-800/90 backdrop-blur">
            <div className="flex flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:px-6">
              <div className="flex flex-1 items-center gap-2 rounded-pill border border-bone-700/60 bg-ink-900 px-3 py-2">
                <Search className="h-4 w-4 text-bone-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="搜索姓名 / 风格 / 标签…"
                  className="flex-1 bg-transparent text-sm text-bone-100 placeholder:text-bone-500 focus:outline-none"
                />
                <kbd className="hidden rounded border border-bone-700/60 bg-ink-700 px-1.5 py-0.5 font-mono text-2xs text-bone-300 md:inline">
                  ⌘K
                </kbd>
              </div>
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-bone-500" />
                <span className="font-mono text-2xs uppercase tracking-[0.18em] text-bone-500">
                  Sort
                </span>
                <div className="flex items-center gap-1 rounded-pill border border-bone-700/60 bg-ink-900 p-0.5">
                  {(["推荐", "评分", "新增"] as SortKey[]).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSort(s)}
                      className={cn(
                        "h-7 rounded-pill px-3 font-mono text-2xs uppercase tracking-[0.16em] transition",
                        sort === s
                          ? "bg-signal text-ink-900"
                          : "text-bone-300 hover:text-bone-100",
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-bone-700/40 px-4 py-3 md:px-6">
              <FilterRow
                label="Gender"
                items={allGenders}
                selected={selectedGenders}
                onToggle={(v) => setSelectedGenders(toggle(selectedGenders, v))}
              />
              <FilterRow
                label="Style"
                items={allStyles}
                selected={selectedStyles}
                onToggle={(v) => setSelectedStyles(toggle(selectedStyles, v))}
              />
              <FilterRow
                label="Language"
                items={allLanguages}
                selected={selectedLangs}
                onToggle={(v) => setSelectedLangs(toggle(selectedLangs, v))}
              />
              <FilterRow
                label="Age"
                items={allAges}
                selected={selectedAges}
                onToggle={(v) => setSelectedAges(toggle(selectedAges, v))}
              />

              {activeCount > 0 && (
                <div className="mt-3 flex items-center justify-between border-t border-bone-700/30 pt-3">
                  <span className="font-mono text-2xs uppercase tracking-[0.18em] text-bone-500">
                    {activeCount} filters active
                  </span>
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center gap-1 font-mono text-2xs uppercase tracking-[0.18em] text-bone-300 hover:text-signal"
                  >
                    <X className="h-3.5 w-3.5" /> Clear all
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Grid */}
          <div className="mt-12 grid grid-cols-2 gap-5 pb-24 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((p, i) => (
              <div
                key={p.id}
                className="animate-rise"
                style={{ animationDelay: `${i * 30}ms` }}
              >
                <PersonaCard
                  persona={p}
                  onClick={() => setOpen(p)}
                />
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="col-span-full grid place-items-center rounded-card border border-dashed border-bone-700/40 py-20">
                <div className="text-center">
                  <div className="font-mono text-2xs uppercase tracking-[0.22em] text-bone-500">
                    No matches
                  </div>
                  <h3 className="mt-2 font-display text-2xl text-bone-300">
                    没找到合适的形象？
                  </h3>
                  <p className="mt-2 text-sm text-bone-500">
                    试试清除筛选条件，或在 Studio 中自定义一个
                  </p>
                  <Button
                    variant="primary"
                    size="sm"
                    className="mt-4"
                    to="/studio"
                  >
                    自定义数字人
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Drawer */}
      {open && (
        <PersonaDrawer
          persona={open}
          onClose={() => setOpen(null)}
          onUse={() => {
            setOpen(null);
            navigate(`/studio?persona=${open.id}`);
          }}
        />
      )}
    </AppShell>
  );
}

function FilterRow({
  label,
  items,
  selected,
  onToggle,
}: {
  label: string;
  items: readonly string[];
  selected: string[];
  onToggle: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2 py-2 md:flex-row md:items-center">
      <div className="w-20 shrink-0 font-mono text-2xs uppercase tracking-[0.18em] text-bone-500">
        {label}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((it) => (
          <Chip
            key={it}
            active={selected.includes(it)}
            onClick={() => onToggle(it)}
          >
            {it}
          </Chip>
        ))}
      </div>
    </div>
  );
}

function PersonaDrawer({
  persona,
  onClose,
  onUse,
}: {
  persona: Persona;
  onClose: () => void;
  onUse: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[60] flex">
      <div
        className="flex-1 bg-ink-950/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <aside className="relative h-full w-full max-w-full overflow-y-auto bg-ink-800 shadow-2xl sm:max-w-[480px]">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-bone-700/40 bg-ink-800/95 px-4 py-4 backdrop-blur sm:px-6">
          <div className="font-mono text-2xs uppercase tracking-[0.22em] text-bone-500">
            Persona · {persona.index}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-pill border border-bone-700/60 p-2 text-bone-300 transition hover:border-signal hover:text-signal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="px-6 py-8">
          <div className="mx-auto h-[420px] w-[300px]">
            <PersonaAvatar persona={persona} size="xl" />
          </div>
          <div className="mt-8 flex items-center justify-between">
            <div>
              <h2 className="font-display text-3xl font-medium text-bone-100">
                {persona.name}
              </h2>
              <div className="mt-1 font-mono text-2xs uppercase tracking-[0.18em] text-bone-500">
                {persona.style} · {persona.gender} · {persona.age}
              </div>
            </div>
            <div className="flex items-center gap-1 rounded-pill bg-signal/10 px-3 py-1.5 text-signal">
              <Star className="h-4 w-4 fill-signal" />
              <span className="font-mono text-sm font-semibold">
                {persona.rating.toFixed(2)}
              </span>
            </div>
          </div>
          <p className="mt-4 text-pretty text-bone-300">{persona.bio}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {persona.tags.map((t) => (
              <span
                key={t}
                className="rounded-chunk border border-bone-700/40 bg-ink-900 px-2 py-0.5 font-mono text-2xs uppercase tracking-[0.18em] text-bone-400"
              >
                {t}
              </span>
            ))}
          </div>

          <hr className="my-8 border-bone-700/40" />

          <div className="space-y-6">
            <div>
              <div className="label-mono">Vibe</div>
              <p className="mt-2 text-pretty text-bone-200">{persona.vibe}</p>
            </div>
            <div>
              <div className="label-mono">Available Languages</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {persona.languages.map((l) => (
                  <span
                    key={l}
                    className="rounded-pill border border-bone-700/60 bg-ink-900 px-2.5 py-1 font-mono text-2xs uppercase tracking-[0.18em] text-bone-200"
                  >
                    {l}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <div className="label-mono">Voices</div>
              <div className="mt-2 space-y-2">
                {persona.voices.map((v) => (
                  <div
                    key={v.id}
                    className="flex items-center justify-between rounded-chunk border border-bone-700/40 bg-ink-900 px-3 py-2"
                  >
                    <div>
                      <div className="font-display text-sm text-bone-100">
                        {v.name}
                      </div>
                      <div className="font-mono text-2xs uppercase tracking-[0.18em] text-bone-500">
                        {v.tone}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="rounded-pill border border-bone-700 p-1.5 text-bone-300 transition hover:border-signal hover:text-signal"
                      aria-label="试听"
                    >
                      <Play className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="label-mono">Sample Reels</div>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="relative aspect-[3/4] overflow-hidden rounded-chunk border border-bone-700/40 bg-ink-900"
                    style={{ backgroundImage: persona.gradient }}
                  >
                    <div className="absolute inset-0 grid place-items-center">
                      <Play className="h-6 w-6 text-bone-100/80" />
                    </div>
                    <div className="absolute bottom-1 left-1 font-mono text-[10px] text-bone-100/70">
                      0{i + 1}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <Button variant="primary" withArrow onClick={onUse} fullWidth>
              使用此形象
            </Button>
            <Link
              to="/studio"
              className="grid h-11 w-11 place-items-center rounded-pill border border-bone-600 text-bone-100 transition hover:border-signal hover:text-signal"
              aria-label="仅预览"
            >
              <Play className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
