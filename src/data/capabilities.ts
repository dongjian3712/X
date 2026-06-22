import type { LucideIcon } from "lucide-react";
import {
  ScanFace,
  Mic2,
  AudioWaveform,
  Smile,
  Languages,
  PlugZap,
} from "lucide-react";

export interface Capability {
  id: string;
  index: string;
  title: string;
  english: string;
  description: string;
  Icon: LucideIcon;
  accent: string;
}

export const capabilities: Capability[] = [
  {
    id: "c-01",
    index: "01",
    title: "超写实形象",
    english: "Hyper-real Faces",
    description:
      "基于 4D 微表情模型，呈现毛孔级皮肤纹理与真实眼神光，支持 360° 任意角度。",
    Icon: ScanFace,
    accent: "#E8FF8B",
  },
  {
    id: "c-02",
    index: "02",
    title: "口型精确同步",
    english: "Lip-sync",
    description: "中英日韩 8 语种口型精准对齐，发音时序误差 < 80ms。",
    Icon: AudioWaveform,
    accent: "#FF6B4A",
  },
  {
    id: "c-03",
    index: "03",
    title: "声音克隆",
    english: "Voice Clone",
    description: "10 秒样本即可克隆声纹，保留方言、口音与呼吸节奏。",
    Icon: Mic2,
    accent: "#8B5CF6",
  },
  {
    id: "c-04",
    index: "04",
    title: "情绪可控",
    english: "Emotion Control",
    description: "从平静、激动到哽咽、愤怒，36 种情绪参数自由调节。",
    Icon: Smile,
    accent: "#E8FF8B",
  },
  {
    id: "c-05",
    index: "05",
    title: "多语种输出",
    english: "Multilingual",
    description: "32 种语言实时互译，唇形与口音同步重对齐。",
    Icon: Languages,
    accent: "#FF8770",
  },
  {
    id: "c-06",
    index: "06",
    title: "API & 直播",
    english: "Live API",
    description: "毫秒级实时驱动接口，可嵌入 WebRTC 直播与数字员工场景。",
    Icon: PlugZap,
    accent: "#8B5CF6",
  },
];
