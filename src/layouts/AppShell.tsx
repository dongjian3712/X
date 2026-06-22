import { type ReactNode } from "react";
import TopNav from "@/components/TopNav";

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-ink-900 text-bone-100">
      <TopNav />
      <div className="pt-[64px] sm:pt-[72px] lg:pt-[92px] xl:pt-[124px] pb-16 sm:pb-0">
        {children}
      </div>
      <SiteFooter />
    </div>
  );
}

function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-bone-700/40 bg-ink-950">
      <div className="mx-auto max-w-[1480px] px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="font-mono text-2xs uppercase tracking-[0.24em] text-bone-500">
              Æ / Aether Persona · 2026
            </div>
            <h2 className="mt-6 font-display text-display-md text-balance text-bone-100">
              让每一个想法，
              <br />
              都长出一张脸。
            </h2>
            <p className="mt-6 max-w-md text-pretty text-bone-400">
              Aether Persona 是一支位于上海与旧金山的 14 人小团队。我们正在构建"输入即所得"的下一代 AI 数字人基础设施。
            </p>
          </div>
          <div className="md:col-span-3">
            <div className="label-mono">Product</div>
            <ul className="mt-4 space-y-2 text-sm text-bone-300">
              <li>数字人形象库</li>
              <li>创作工作台</li>
              <li>实时直播 API</li>
              <li>声音克隆 SDK</li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <div className="label-mono">Company</div>
            <ul className="mt-4 space-y-2 text-sm text-bone-300">
              <li>关于我们</li>
              <li>招贤纳士</li>
              <li>隐私政策</li>
              <li>服务条款</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-bone-700/40 pt-6 font-mono text-2xs uppercase tracking-[0.24em] text-bone-500 md:flex-row md:items-center">
          <span>© 2026 Aether Labs Inc. — All rights reserved.</span>
          <span>Made with ☕ &amp; latency in Shanghai · SF</span>
        </div>
      </div>
    </footer>
  );
}
