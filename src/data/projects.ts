export type ProjectStatus = "已完成" | "生成中" | "草稿";

export interface Project {
  id: string;
  title: string;
  personaId: string;
  status: ProjectStatus;
  duration: string;
  durationSec: number;
  language: string;
  updatedAt: string;
  /** 简短的脚本摘要 */
  excerpt: string;
  /** 渐变同 persona */
  gradient: string;
  initial: string;
  accent: string;
  shape: "orbit" | "prism" | "split" | "halo" | "stripe" | "mesh" | "blot" | "tape";
}

export const initialProjects: Project[] = [
  {
    id: "prj-001",
    title: "Q3 财报解读 · 30s",
    personaId: "p-01",
    status: "已完成",
    duration: "00:32",
    durationSec: 32,
    language: "中文（普通话）",
    updatedAt: "2026-06-19 14:02",
    excerpt: "本季度营收同比增长 28%，海外业务贡献率首次过半……",
    gradient:
      "linear-gradient(135deg, #1A1A1F 0%, #2E2E36 50%, #0F0F12 100%)",
    initial: "L",
    accent: "#E8FF8B",
    shape: "orbit",
  },
  {
    id: "prj-002",
    title: "联名球鞋发布预告",
    personaId: "p-02",
    status: "已完成",
    duration: "00:18",
    durationSec: 18,
    language: "英语（美式）",
    updatedAt: "2026-06-18 22:30",
    excerpt: "Drop incoming. 6.22 — global release, two colorways.",
    gradient:
      "linear-gradient(160deg, #FF6B4A 0%, #1A1A1F 60%, #0A0A0B 100%)",
    initial: "K",
    accent: "#FF6B4A",
    shape: "stripe",
  },
  {
    id: "prj-003",
    title: "宋代美学导览",
    personaId: "p-07",
    status: "生成中",
    duration: "—",
    durationSec: 0,
    language: "中文（普通话）",
    updatedAt: "2026-06-21 10:18",
    excerpt: "从《清明上河图》看北宋汴河两岸的市井百态……",
    gradient:
      "linear-gradient(160deg, #1A1A1F 0%, #FF6B4A 60%, #E8FF8B 100%)",
    initial: "李",
    accent: "#FF6B4A",
    shape: "tape",
  },
  {
    id: "prj-004",
    title: "夏季新品开箱",
    personaId: "p-04",
    status: "已完成",
    duration: "01:14",
    durationSec: 74,
    language: "中文（普通话）",
    updatedAt: "2026-06-15 09:11",
    excerpt: "今年夏天最值得入手的五件小众单品，颜值与功能都拉满。",
    gradient:
      "linear-gradient(135deg, #FFD7C2 0%, #FF6B4A 50%, #1A1A1F 100%)",
    initial: "M",
    accent: "#FF8770",
    shape: "blot",
  },
  {
    id: "prj-005",
    title: "ASMR 助眠 · 雨夜",
    personaId: "p-09",
    status: "草稿",
    duration: "—",
    durationSec: 0,
    language: "中文（普通话）",
    updatedAt: "2026-06-21 23:55",
    excerpt: "闭上眼睛，听一会儿雨打在屋檐上的声音……",
    gradient:
      "linear-gradient(150deg, #F2FFB8 0%, #FF8770 50%, #1A1A1F 100%)",
    initial: "陈",
    accent: "#E8FF8B",
    shape: "blot",
  },
  {
    id: "prj-006",
    title: "Q2 产品发布会 Keynote",
    personaId: "p-10",
    status: "已完成",
    duration: "04:38",
    durationSec: 278,
    language: "英语（美式）",
    updatedAt: "2026-06-10 18:45",
    excerpt: "Introducing the next era of Aether. Built for creators.",
    gradient:
      "linear-gradient(135deg, #0F0F12 0%, #1A1A1F 50%, #2E2E36 100%)",
    initial: "M",
    accent: "#E8FF8B",
    shape: "halo",
  },
];
