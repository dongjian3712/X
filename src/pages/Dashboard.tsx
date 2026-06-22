import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Download,
  Filter,
  MoreHorizontal,
  Play,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import AppShell from "@/layouts/AppShell";
import Button from "@/components/Button";
import Chip from "@/components/Chip";
import Counter from "@/components/Counter";
import PersonaAvatar from "@/components/PersonaAvatar";
import { useProjectStore } from "@/stores/useProjectStore";
import { cn } from "@/lib/utils";
import { useAnimatedNumber } from "@/hooks/useAnimatedNumber";
import { getPersonaById } from "@/data/personas";
import type { ProjectStatus } from "@/data/projects";

type FilterKey = "全部" | ProjectStatus;

const statusToChip: Record<ProjectStatus, string> = {
  已完成: "bg-signal/15 text-signal",
  生成中: "bg-coral/15 text-coral",
  草稿: "bg-ink-700 text-bone-300",
};

export default function Dashboard() {
  const { projects, removeProject } = useProjectStore();
  const [filter, setFilter] = useState<FilterKey>("全部");
  const [search, setSearch] = useState("");

  const counts = useMemo(() => {
    const c = { 全部: projects.length, 已完成: 0, 生成中: 0, 草稿: 0 };
    projects.forEach((p) => {
      c[p.status] += 1;
    });
    return c;
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      if (filter !== "全部" && p.status !== filter) return false;
      if (search && !`${p.title}${p.excerpt}${p.language}`.toLowerCase().includes(search.toLowerCase()))
        return false;
      return true;
    });
  }, [projects, filter, search]);

  const totalSec = projects.reduce((acc, p) => acc + p.durationSec, 0);
  const totalMin = Math.floor(totalSec / 60);

  const a1 = useAnimatedNumber(projects.length);
  const a2 = useAnimatedNumber(counts.已完成);
  const a3 = useAnimatedNumber(totalMin);

  return (
    <AppShell>
      <section className="relative">
        <div className="absolute inset-0 -z-10 grid-bg-fine opacity-30" />
        <div className="mx-auto max-w-[1480px] px-6 pt-10 md:pt-16">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-3 font-mono text-2xs uppercase tracking-[0.24em] text-bone-500">
                <span className="text-signal">03</span>
                <span className="h-px w-6 bg-bone-500" />
                Dashboard · 项目仪表盘
              </div>
              <h1 className="mt-4 font-display text-display-md font-light tracking-tight text-bone-100 text-balance">
                你的全部作品，<br />
                都长在同一棵数字树上。
              </h1>
            </div>
            <Button variant="primary" withArrow to="/studio">
              <Plus className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap">新建项目</span>
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 gap-y-10 border-y border-bone-700/40 py-10 md:grid-cols-4">
            <Counter label="Total Projects" value={a1} suffix="" />
            <Counter label="Completed" value={a2} suffix="" />
            <Counter label="Total Runtime" value={a3} suffix="min" />
            <Counter label="Storage" value={a1 * 24} suffix="MB" />
          </div>

          {/* Filters */}
          <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <Filter className="h-4 w-4 text-bone-500" />
              {(["全部", "已完成", "生成中", "草稿"] as FilterKey[]).map((f) => (
                <Chip
                  key={f}
                  active={filter === f}
                  onClick={() => setFilter(f)}
                  size="md"
                >
                  {f} <span className="opacity-60">· {counts[f]}</span>
                </Chip>
              ))}
            </div>
            <div className="flex items-center gap-2 rounded-pill border border-bone-700/60 bg-ink-900 px-3 py-2">
              <Search className="h-4 w-4 text-bone-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="搜索项目 / 语言…"
                className="w-64 bg-transparent text-sm text-bone-100 placeholder:text-bone-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Table */}
          <div className="mt-6 overflow-hidden rounded-card border border-bone-700/40">
            <div className="grid grid-cols-12 items-center gap-3 border-b border-bone-700/40 bg-ink-800/60 px-4 py-3 font-mono text-2xs uppercase tracking-[0.18em] text-bone-500 md:px-6">
              <div className="col-span-5 md:col-span-4">Project</div>
              <div className="col-span-3 hidden md:block">Persona</div>
              <div className="col-span-2 hidden md:block">Duration</div>
              <div className="col-span-1 hidden md:block">Status</div>
              <div className="col-span-3 text-right md:col-span-2">Actions</div>
            </div>
            {filtered.length === 0 ? (
              <div className="grid place-items-center py-24 text-center">
                <div className="font-mono text-2xs uppercase tracking-[0.18em] text-bone-500">
                  Empty
                </div>
                <h3 className="mt-2 font-display text-2xl text-bone-300">
                  这里还没有项目
                </h3>
                <p className="mt-2 text-sm text-bone-500">
                  去 Studio 创建你的第一部数字人视频
                </p>
                <Button variant="primary" withArrow to="/studio" className="mt-6">
                  开始创作
                </Button>
              </div>
            ) : (
              <ul className="divide-y divide-bone-700/40 bg-ink-900">
                {filtered.map((p) => {
                  const persona = getPersonaById(p.personaId);
                  return (
                    <li
                      key={p.id}
                      className="group grid grid-cols-12 items-center gap-3 px-4 py-4 transition hover:bg-ink-800 md:px-6"
                    >
                      <div className="col-span-12 flex items-center gap-3 md:col-span-4">
                        <div className="h-14 w-10 shrink-0">
                          <PersonaAvatar persona={persona!} size="sm" />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate font-display text-base font-medium text-bone-100">
                            {p.title}
                          </div>
                          <div className="truncate font-mono text-2xs uppercase tracking-[0.18em] text-bone-500">
                            {p.id} · {p.language} · {p.updatedAt}
                          </div>
                        </div>
                      </div>
                      <div className="col-span-6 hidden font-mono text-2xs uppercase tracking-[0.18em] text-bone-400 md:col-span-3 md:flex md:items-center">
                        {persona?.name}
                        <span className="ml-2 rounded-pill border border-bone-700/40 bg-ink-800 px-1.5 py-0.5 text-[10px] text-bone-300">
                          {persona?.style}
                        </span>
                      </div>
                      <div className="col-span-3 hidden font-mono text-sm tabular-nums text-bone-200 md:col-span-2 md:block">
                        {p.duration}
                      </div>
                      <div className="col-span-3 hidden md:col-span-1 md:block">
                        <span
                          className={cn(
                            "rounded-pill px-2 py-0.5 font-mono text-2xs uppercase tracking-[0.18em]",
                            statusToChip[p.status],
                          )}
                        >
                          {p.status}
                        </span>
                      </div>
                      <div className="col-span-12 flex items-center justify-end gap-2 md:col-span-2">
                        <Link
                          to="/studio"
                          className="grid h-9 w-9 place-items-center rounded-pill border border-bone-700 text-bone-300 transition hover:border-signal hover:text-signal"
                          aria-label="播放"
                        >
                          <Play className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          className="grid h-9 w-9 place-items-center rounded-pill border border-bone-700 text-bone-300 transition hover:border-signal hover:text-signal"
                          aria-label="下载"
                          disabled={p.status !== "已完成"}
                        >
                          <Download className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeProject(p.id)}
                          className="grid h-9 w-9 place-items-center rounded-pill border border-bone-700 text-bone-300 transition hover:border-coral hover:text-coral"
                          aria-label="删除"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          className="hidden h-9 w-9 place-items-center rounded-pill border border-bone-700 text-bone-300 transition hover:border-signal hover:text-signal md:grid"
                          aria-label="更多"
                        >
                          <MoreHorizontal className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Empty state for first time */}
          {projects.length === 0 && (
            <div className="mt-6 rounded-card border border-dashed border-bone-700/40 p-10 text-center">
              <p className="text-sm text-bone-400">
                你已清空所有项目。本地数据存储于浏览器，可随时清空回收站。
              </p>
            </div>
          )}
        </div>
      </section>
    </AppShell>
  );
}
