# 数字人生成平台 — 技术架构文档

## 1. 架构设计

```mermaid
flowchart TB
    subgraph Client["浏览器（客户端）"]
        UI["React 组件层<br/>Pages / Components"]
        Store["Zustand 状态层<br/>useStudioStore / useProjectStore"]
        Router["React Router v6<br/>路由"]
        Mock["Mock 数据层<br/>personas.ts / projects.ts"]
    end
    UI --> Store
    UI --> Router
    UI --> Mock
    Store -.持久化.-> LS["localStorage<br/>（仅项目数据）"]
```

本项目为纯前端 Demo，**不引入后端服务**，所有数据使用 TypeScript 写死的 mock 文件。生成动效用 `setTimeout` 模拟，输出"假进度"。

## 2. 技术描述

| 维度 | 选型 | 说明 |
|------|------|------|
| 框架 | React 18 + TypeScript | 函数组件 + Hooks |
| 构建 | Vite 5 | 快速冷启动 |
| 样式 | Tailwind CSS 3 | utility-first；自定义 design tokens |
| 路由 | react-router-dom v6 | History 模式 |
| 状态 | zustand | 轻量、TS 友好；无 Provider 嵌套 |
| 图标 | lucide-react | 统一线性图标 |
| 字体 | Google Fonts（Fraunces / Inter Tight / JetBrains Mono / Noto Sans SC） | 通过 index.html link 引入 |
| 动画 | Tailwind + 原生 CSS keyframes | 不引入 framer-motion 以控制体积 |
| 包管理 | pnpm | 若环境无 pnpm 则降级 npm |

## 3. 目录结构

```
src/
├── components/        # 通用组件（Button、Card、Chip、StepIndicator、NoiseOverlay…）
├── layouts/           # 顶层布局（AppShell 含导航）
├── pages/             # 路由级页面
│   ├── Home.tsx
│   ├── Personas.tsx
│   ├── Studio.tsx
│   ├── Dashboard.tsx
│   └── Manifesto.tsx
├── stores/            # zustand store
│   ├── useStudioStore.ts
│   └── useProjectStore.ts
├── data/              # mock 数据
│   ├── personas.ts
│   ├── capabilities.ts
│   └── projects.ts
├── hooks/             # 通用 hooks
├── utils/             # 工具函数
├── App.tsx            # 路由 + Provider
├── main.tsx
└── index.css          # 全局样式 + Tailwind 入口
```

## 4. 路由定义

| 路由 | 组件 | 用途 |
|------|------|------|
| `/` | `Home` | 落地页：Hero + 能力 + 画廊 + 数据 |
| `/personas` | `Personas` | 数字人库浏览 |
| `/studio` | `Studio` | 创作工作台（4 步向导） |
| `/dashboard` | `Dashboard` | 作品管理与历史 |
| `/manifesto` | `Manifesto` | 品牌叙事 |
| `*` | 重定向到 `/` | 兜底 |

## 5. 状态设计

### 5.1 useStudioStore

| 字段 | 类型 | 用途 |
|------|------|------|
| `currentStep` | `1 \| 2 \| 3 \| 4` | 当前步骤 |
| `selectedPersonaId` | `string \| null` | 已选形象 |
| `script` | `string` | 脚本内容 |
| `voice` | `{ speed, pitch, emotion }` | 声音参数 |
| `renderProgress` | `number` | 渲染进度 0-100 |
| `actions` | `setStep / selectPersona / setScript / setVoice / reset` | 方法 |

### 5.2 useProjectStore

| 字段 | 类型 | 用途 |
|------|------|------|
| `projects` | `Project[]` | 项目列表（持久化到 localStorage） |
| `addProject` | `(p: Project) => void` | 新增 |
| `updateProject` | `(id, patch) => void` | 局部更新 |

## 6. Mock 数据

- `personas.ts`：12 个预设数字人，含 id、name、gender、style、language、age、rating、cover gradient、tags
- `capabilities.ts`：6 个能力卡，含 icon、title、description
- `projects.ts`：初始 6 条 demo 项目

## 7. 关键交互

- **数字人卡片**：使用 CSS 渐变 + 装饰几何 + 噪点纹理生成"伪形象"
- **Hero 背景**：`@keyframes grid-drift` 实现无限循环网格漂移
- **波形可视化**：根据当前脚本字数 + 噪声随机生成 SVG path
- **渲染进度**：定时器递增，60-90 秒后标记完成并写入 store

## 8. 性能与无障碍

- 所有页面 lazy-eager，无重型资源
- 关键交互元素具备可见 focus ring
- 颜色对比度满足 WCAG AA（深底浅字 + 荧光强调）
- 暗色为唯一主题，避免用户被强光刺眼

## 9. 后续扩展（不在本期 Demo 范围）

- 接入真实 TTS / 唇形同步 SDK
- 接入 WebRTC 直播
- 多人协作 + 项目分享
- 付费配额与计费
