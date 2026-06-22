import { Link } from "react-router-dom";
import { ArrowUpRight, Play, Sparkles, ArrowRight } from "lucide-react";
import AppShell from "@/layouts/AppShell";
import Button from "@/components/Button";
import Counter from "@/components/Counter";
import Marquee from "@/components/Marquee";
import PersonaAvatar from "@/components/PersonaAvatar";
import { capabilities } from "@/data/capabilities";
import { personas } from "@/data/personas";
import { useAnimatedNumber } from "@/hooks/useAnimatedNumber";

const workflowSteps = [
  { id: "01", title: "选形象", desc: "从 120+ 超写实形象中挑一位" },
  { id: "02", title: "写脚本", desc: "粘贴文本 / 模板 / 一键 AI 续写" },
  { id: "03", title: "调声音", desc: "语速 · 音调 · 情绪实时滑杆" },
  { id: "04", title: "导出", desc: "1080p / 4K · MP4 · GIF · Live RTMP" },
];

export default function Home() {
  const v1 = useAnimatedNumber(8421932);
  const v2 = useAnimatedNumber(126);
  const v3 = useAnimatedNumber(32);
  const v4 = useAnimatedNumber(18420);

  return (
    <AppShell>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 grid-bg animate-drift-slower opacity-60" />
        <div
          className="absolute inset-0 -z-10 opacity-90"
          style={{
            background:
              "radial-gradient(60% 50% at 70% 30%, rgba(232,255,139,0.10), transparent 60%), radial-gradient(40% 40% at 10% 80%, rgba(255,107,74,0.08), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-[1480px] px-6 pb-20 pt-12 md:pt-20">
          <div className="flex items-center justify-between text-bone-400">
            <div className="font-mono text-2xs uppercase tracking-[0.24em]">
              Aether Persona · Issue 06
            </div>
            <div className="hidden items-center gap-3 font-mono text-2xs uppercase tracking-[0.24em] md:flex">
              <span className="h-1.5 w-1.5 animate-blink rounded-full bg-signal" />
              New · 4D 唇形同步 v2 已上线
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 md:mt-16 md:grid-cols-12">
            <div className="md:col-span-8">
              <h1 className="font-display text-display-xl font-light leading-[0.92] tracking-tightest text-bone-100">
                <span className="block">给想法</span>
                <span className="block">
                  <span className="relative inline-block">
                    <span className="relative z-10 text-signal">长一张脸</span>
                    <span
                      className="absolute bottom-2 left-0 right-0 -z-0 h-3 bg-signal/20"
                      aria-hidden
                    />
                  </span>
                  。
                </span>
              </h1>
              <p className="mt-8 max-w-xl text-pretty text-lg text-bone-300">
                Aether Persona 是一款 AI 数字人生成平台。输入一段文字，60 秒后，
                <br className="hidden md:block" />
                你的超写实数字分身就会开口说话。无需摄影机、无需演员、无需剪辑。
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Button variant="primary" size="lg" withArrow to="/studio">
                  立即创作
                </Button>
                <Button variant="ghost" size="lg" to="/personas">
                  <Play className="h-4 w-4 shrink-0" />
                  <span className="whitespace-nowrap">浏览形象库</span>
                </Button>
                <div className="ml-2 flex items-center gap-2 font-mono text-2xs uppercase tracking-[0.18em] text-bone-500">
                  <span className="h-px w-6 bg-bone-500" /> 免登录 · 60s 出片
                </div>
              </div>
            </div>

            <div className="relative md:col-span-4">
              <div className="relative mx-auto h-[420px] w-[300px]">
                <div className="absolute inset-0 -rotate-6">
                  <PersonaAvatar persona={personas[5]} size="xl" />
                </div>
                <div className="absolute -bottom-6 -right-2 rotate-[6deg]">
                  <PersonaAvatar persona={personas[7]} size="lg" />
                </div>
                {/* Floating tag */}
                <div className="absolute -left-6 top-12 flex flex-col gap-1 rounded-card border border-bone-700/60 bg-ink-800/90 px-3 py-2 backdrop-blur">
                  <div className="font-mono text-2xs uppercase tracking-[0.18em] text-bone-500">
                    Live
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 animate-blink rounded-full bg-coral" />
                    <span className="font-mono text-xs text-bone-100">
                      Aria-9 · 4K · 60fps
                    </span>
                  </div>
                </div>
                {/* Floating chip */}
                <div className="absolute -bottom-2 left-4 flex items-center gap-2 rounded-pill border border-signal/40 bg-signal px-3 py-1.5 text-ink-900">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span className="font-mono text-2xs uppercase tracking-[0.18em]">
                    Now rendering · 32 langs
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Live metrics */}
          <div className="mt-20 grid grid-cols-2 gap-y-10 border-t border-bone-700/40 pt-10 md:grid-cols-4">
            <Counter label="Generated Videos" value={v1} suffix="+" />
            <Counter label="Available Personas" value={v2} suffix="+" />
            <Counter label="Supported Languages" value={v3} />
            <Counter label="Active Creators" value={v4} suffix="+" />
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <Marquee
        items={[
          "Lip-Sync v2",
          "32 Languages",
          "Voice Clone",
          "4K · 60fps",
          "WebRTC Live",
          "Emotion Control",
          "API & SDK",
          "Real-time Render",
        ]}
        separator="✦"
      />

      {/* CAPABILITIES */}
      <section className="relative py-24">
        <div className="mx-auto max-w-[1480px] px-6">
          <SectionHeader
            code="01"
            eyebrow="Capabilities"
            title="六项能力，组成一个会说话的人"
            description="把数字人的生产拆解为可独立调用的能力单元，像搭乐高一样组合。"
          />
          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-card border border-bone-700/40 bg-bone-700/40 md:grid-cols-3">
            {capabilities.map((c) => (
              <div
                key={c.id}
                className="group relative flex flex-col gap-4 bg-ink-900 p-8 transition hover:bg-ink-800"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xs uppercase tracking-[0.22em] text-bone-500">
                    {c.index} · {c.english}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-bone-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
                    aria-hidden
                  />
                </div>
                <c.Icon
                  className="h-9 w-9"
                  style={{ color: c.accent }}
                  strokeWidth={1.5}
                />
                <h3 className="font-display text-2xl font-medium text-bone-100">
                  {c.title}
                </h3>
                <p className="text-sm text-bone-400">{c.description}</p>
                <div
                  className="absolute bottom-0 left-0 h-px w-0 bg-signal transition-all group-hover:w-full"
                  aria-hidden
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="relative py-24">
        <div className="mx-auto max-w-[1480px] px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              code="02"
              eyebrow="Featured Personas"
              title="精选形象 · 今日可立即使用"
              description="点击任意形象「使用此形象」，将自动进入工作台预选状态。"
              inline
            />
            <Link
              to="/personas"
              className="group inline-flex items-center gap-2 rounded-pill border border-bone-600 px-4 py-2 font-mono text-2xs uppercase tracking-[0.18em] text-bone-200 transition hover:border-signal hover:text-signal"
            >
              浏览全部 126 位
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="no-scrollbar mask-fade-x mt-12 flex snap-x-mandatory gap-5 overflow-x-auto pb-4">
            {personas.slice(0, 8).map((p, i) => (
              <Link
                key={p.id}
                to={`/studio?persona=${p.id}`}
                className="group relative flex w-[260px] shrink-0 snap-center flex-col gap-3 focus-ring rounded-card"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <PersonaAvatar persona={p} size="lg" showLabel />
                <div className="flex items-center justify-between px-1">
                  <div>
                    <div className="font-display text-base font-semibold text-bone-100">
                      {p.name}
                    </div>
                    <div className="font-mono text-2xs uppercase tracking-[0.18em] text-bone-500">
                      {p.style}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 rounded-pill border border-bone-700/60 bg-ink-800 px-2 py-1 text-bone-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                    <span className="font-mono text-2xs tracking-[0.18em]">
                      {p.languages.length} LANGS
                    </span>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 -z-0 rounded-card ring-1 ring-inset ring-transparent transition group-hover:ring-signal/40" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="relative py-24">
        <div className="mx-auto max-w-[1480px] px-6">
          <SectionHeader
            code="03"
            eyebrow="Workflow"
            title="4 步生成一部 30 秒口播视频"
            description="从想法到成片，最快 60 秒。"
          />
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-4">
            {workflowSteps.map((s, i) => (
              <div
                key={s.id}
                className="group relative flex flex-col gap-4 rounded-card border border-bone-700/40 bg-ink-800 p-6 transition hover:border-signal/60"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl font-light text-signal">
                    {s.id}
                  </span>
                  <span className="font-mono text-2xs uppercase tracking-[0.22em] text-bone-500">
                    Step {i + 1}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-medium text-bone-100">
                  {s.title}
                </h3>
                <p className="text-sm text-bone-400">{s.desc}</p>
                <div className="mt-auto h-1 w-full overflow-hidden rounded-pill bg-ink-700">
                  <div
                    className="h-full bg-signal transition-all"
                    style={{ width: `${(i + 1) * 25}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="relative py-24">
        <div className="mx-auto max-w-[1480px] px-6">
          <div className="relative overflow-hidden rounded-card border border-bone-700/40 bg-ink-800 px-8 py-16 md:px-16 md:py-24">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(50% 60% at 80% 20%, rgba(232,255,139,0.18), transparent 70%), radial-gradient(40% 50% at 0% 100%, rgba(255,107,74,0.12), transparent 70%)",
              }}
            />
            <div className="relative grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
              <div className="md:col-span-8">
                <div className="font-mono text-2xs uppercase tracking-[0.22em] text-bone-500">
                  Start · in 60s
                </div>
                <h2 className="mt-4 font-display text-display-lg font-light leading-[0.96] tracking-tight text-bone-100">
                  打开浏览器，<br />
                  <span className="text-signal">让想法先说第一句话</span>。
                </h2>
              </div>
              <div className="flex flex-col items-start gap-3 md:col-span-4 md:items-end">
                <Button variant="primary" size="lg" withArrow to="/studio">
                  打开工作台
                </Button>
                <div className="font-mono text-2xs uppercase tracking-[0.22em] text-bone-500">
                  No credit card · 30s free trial
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}

function SectionHeader({
  code,
  eyebrow,
  title,
  description,
  inline,
}: {
  code: string;
  eyebrow: string;
  title: string;
  description?: string;
  inline?: boolean;
}) {
  return (
    <div className={inline ? "" : "max-w-2xl"}>
      <div className="flex items-center gap-3 font-mono text-2xs uppercase tracking-[0.24em] text-bone-500">
        <span className="text-signal">{code}</span>
        <span className="h-px w-6 bg-bone-500" />
        {eyebrow}
      </div>
      <h2 className="mt-6 font-display text-display-md font-light leading-[1.02] tracking-tight text-bone-100 text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-xl text-pretty text-base text-bone-400">
          {description}
        </p>
      )}
    </div>
  );
}
