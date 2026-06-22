import AppShell from "@/layouts/AppShell";
import Button from "@/components/Button";
import { ArrowRight } from "lucide-react";

export default function Manifesto() {
  return (
    <AppShell>
      <section className="relative">
        <div className="absolute inset-0 -z-10 grid-bg-fine opacity-30" />
        <div className="mx-auto max-w-[1480px] px-6 pt-10 md:pt-16">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="sticky top-32">
                <div className="flex items-center gap-3 font-mono text-2xs uppercase tracking-[0.24em] text-bone-500">
                  <span className="text-signal">04</span>
                  <span className="h-px w-6 bg-bone-500" />
                  Manifesto · 品牌宣言
                </div>
                <h1 className="mt-6 font-display text-display-lg font-light leading-[0.95] tracking-tight text-bone-100 text-balance">
                  我们相信，<br />
                  创作权应属于<br />
                  每一个会思考的人。
                </h1>
                <div className="mt-10 font-mono text-2xs uppercase tracking-[0.22em] text-bone-500">
                  <div>— Aether Labs · 2026</div>
                  <div className="mt-1 text-signal">Manifesto · v3.2</div>
                </div>
                <div className="mt-12">
                  <Button variant="primary" withArrow to="/studio">
                    立即开始
                  </Button>
                </div>
              </div>
            </div>

            <div className="space-y-16 lg:col-span-8">
              <ManifestoBlock
                index="I"
                title="Why we exist"
                body={
                  <>
                    2019 年的某个雨夜，我们的创始人剪辑一段两分钟的视频剪了 47 次。
                    摄影机前的紧张、演员的不确定性、剪辑软件的庞杂，让一个本可以轻松表达的想法
                    被无谓地消耗。
                    <br />
                    <br />
                    我们开始想：<em className="text-signal not-italic">如果可以有一个永远不会疲惫、永远懂你、永远愿意陪你试错的"另一个自己"，那创作会变成什么样？</em>
                    <br />
                    <br />
                    Aether 由此诞生。
                  </>
                }
              />

              <ManifestoBlock
                index="II"
                title="What we believe"
                body={
                  <ul className="space-y-3">
                    {[
                      "技术应当放大人的表达，而非取代它。",
                      "数字人是创作伙伴，不是替代品。",
                      "美学和工程学应该被同等尊重。",
                      "构建未来，要先有敢于想象它的手艺人。",
                    ].map((it, i) => (
                      <li key={i} className="flex gap-3 text-bone-200">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                        <span className="text-pretty">{it}</span>
                      </li>
                    ))}
                  </ul>
                }
              />

              <ManifestoBlock
                index="III"
                title="How we build"
                body={
                  <>
                    我们的团队由 14 名研究员、工程师、设计师与导演组成。我们不追求最快的发布，
                    我们追求每一个像素都讲得通，每一行代码都对得起创作者。
                    <br />
                    <br />
                    我们的技术栈：神经辐射场、扩散模型、3D 高斯泼溅、低延迟流式推理，
                    以及一行行被仔细打磨的代码。
                  </>
                }
              />

              <ManifestoBlock
                index="IV"
                title="Where we're going"
                body={
                  <>
                    我们正在为下一个 10 亿创作者构建基础设施。
                    从口播视频，到直播电商，到企业培训、到元宇宙——Aether Persona
                    将成为他们最重要的表达工具之一。
                    <br />
                    <br />
                    如果你也相信创作不应被技术门槛挡在门外，欢迎加入我们。
                  </>
                }
              />

              <div className="border-t border-bone-700/40 pt-8">
                <div className="font-mono text-2xs uppercase tracking-[0.22em] text-bone-500">
                  Signed
                </div>
                <div className="mt-3 font-display text-3xl italic text-bone-200">
                  — The Aether Labs Team
                </div>
                <div className="mt-1 font-mono text-2xs uppercase tracking-[0.22em] text-bone-500">
                  Shanghai · San Francisco · 2026
                </div>
              </div>

              <div className="rounded-card border border-bone-700/40 bg-ink-800 p-8">
                <div className="font-mono text-2xs uppercase tracking-[0.22em] text-bone-500">
                  Next
                </div>
                <h3 className="mt-3 font-display text-3xl font-light text-bone-100">
                  准备好让你的想法，
                  <br />
                  <span className="text-signal">长出一张脸</span>了吗？
                </h3>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button variant="primary" withArrow to="/studio">
                    打开工作台
                  </Button>
                  <Button variant="ghost" to="/personas">
                    <span className="whitespace-nowrap">浏览形象库</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}

function ManifestoBlock({
  index,
  title,
  body,
}: {
  index: string;
  title: string;
  body: React.ReactNode;
}) {
  return (
    <article>
      <div className="flex items-baseline gap-6">
        <span className="font-display text-5xl font-light text-signal">{index}</span>
        <h2 className="font-display text-3xl font-light text-bone-100">{title}</h2>
      </div>
      <div className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-bone-300">
        {body}
      </div>
    </article>
  );
}
