export type Gender = "女性" | "男性" | "中性";
export type Style =
  | "商业精英"
  | "潮流先锋"
  | "学术专家"
  | "亲和邻家"
  | "银发知性"
  | "虚拟偶像"
  | "历史人物"
  | "未来幻想";
export type Language =
  | "中文（普通话）"
  | "中文（粤语）"
  | "英语（美式）"
  | "英语（英式）"
  | "日语"
  | "韩语"
  | "西班牙语"
  | "阿拉伯语";
export type Age = "20s" | "30s" | "40s" | "50s+";

export interface Persona {
  id: string;
  /** 编号，用于显示 */
  index: string;
  name: string;
  gender: Gender;
  style: Style;
  languages: Language[];
  age: Age;
  rating: number;
  /** 是否热门 */
  hot?: boolean;
  /** 描述性格 */
  vibe: string;
  /** 简短履历 */
  bio: string;
  /** 渐变色，用于生成伪形象 */
  gradient: string;
  /** 装饰几何 ID */
  shape: "orbit" | "prism" | "split" | "halo" | "stripe" | "mesh" | "blot" | "tape";
  /** 头像首字母 */
  initial: string;
  /** 主色，用于局部装饰 */
  accent: string;
  tags: string[];
  /** 可用音色 */
  voices: { id: string; name: string; tone: string }[];
}

export const personas: Persona[] = [
  {
    id: "p-01",
    index: "01",
    name: "林知微",
    gender: "女性",
    style: "商业精英",
    languages: ["中文（普通话）", "英语（美式）"],
    age: "30s",
    rating: 4.9,
    hot: true,
    vibe: "冷静、克制、信息密度高",
    bio: "前 CNBC 主播，语速稳定，适合财报、品牌故事与高端发布会。",
    gradient: "linear-gradient(135deg, #1A1A1F 0%, #2E2E36 50%, #0F0F12 100%)",
    shape: "orbit",
    initial: "L",
    accent: "#E8FF8B",
    tags: ["财经", "新闻播报", "英语"],
    voices: [
      { id: "v-lin-a", name: "知微·标准", tone: "中音 · 沉稳" },
      { id: "v-lin-b", name: "知微·低沉", tone: "低音 · 力量" },
    ],
  },
  {
    id: "p-02",
    index: "02",
    name: "Kai",
    gender: "男性",
    style: "潮流先锋",
    languages: ["英语（美式）", "日语"],
    age: "20s",
    rating: 4.8,
    hot: true,
    vibe: "锋利、潮酷、节奏感强",
    bio: "为潮牌联名视频而生，街头与赛博朋克美学两栖。",
    gradient: "linear-gradient(160deg, #FF6B4A 0%, #1A1A1F 60%, #0A0A0B 100%)",
    shape: "stripe",
    initial: "K",
    accent: "#FF6B4A",
    tags: ["潮流", "街拍", "联名"],
    voices: [
      { id: "v-kai-a", name: "Kai·Energy", tone: "高音 · 节奏" },
    ],
  },
  {
    id: "p-03",
    index: "03",
    name: "苏怀瑾",
    gender: "男性",
    style: "学术专家",
    languages: ["中文（普通话）", "英语（英式）"],
    age: "40s",
    rating: 4.95,
    vibe: "儒雅、循循善诱",
    bio: "复旦历史系教授化身，擅长把复杂知识讲得清楚。",
    gradient: "linear-gradient(150deg, #1A1A1F 0%, #3D3D47 50%, #131316 100%)",
    shape: "halo",
    initial: "S",
    accent: "#E8FF8B",
    tags: ["知识", "讲座", "历史"],
    voices: [
      { id: "v-su-a", name: "怀瑾·讲授", tone: "中音 · 清晰" },
    ],
  },
  {
    id: "p-04",
    index: "04",
    name: "Mira",
    gender: "女性",
    style: "亲和邻家",
    languages: ["中文（普通话）", "英语（美式）", "西班牙语"],
    age: "20s",
    rating: 4.7,
    vibe: "邻家、亲切、会笑",
    bio: "生活类与美妆内容的天选，转化率常年霸榜。",
    gradient: "linear-gradient(135deg, #FFD7C2 0%, #FF6B4A 50%, #1A1A1F 100%)",
    shape: "blot",
    initial: "M",
    accent: "#FF8770",
    tags: ["美妆", "生活", "好物"],
    voices: [
      { id: "v-mira-a", name: "Mira·亲切", tone: "中音 · 温柔" },
    ],
  },
  {
    id: "p-05",
    index: "05",
    name: "周延年",
    gender: "男性",
    style: "银发知性",
    languages: ["中文（普通话）", "中文（粤语）"],
    age: "50s+",
    rating: 4.85,
    vibe: "从容、稳重、阅历感",
    bio: "高端访谈、文化纪录片、企业家对话的代名词。",
    gradient: "linear-gradient(150deg, #131316 0%, #2E2E36 50%, #0F0F12 100%)",
    shape: "prism",
    initial: "Z",
    accent: "#E8FF8B",
    tags: ["访谈", "纪录", "文化"],
    voices: [
      { id: "v-zhou-a", name: "延年·从容", tone: "低音 · 厚实" },
    ],
  },
  {
    id: "p-06",
    index: "06",
    name: "Aria-9",
    gender: "女性",
    style: "虚拟偶像",
    languages: ["日语", "英语（美式）", "韩语"],
    age: "20s",
    rating: 4.92,
    hot: true,
    vibe: "未来感、二次元、表演力",
    bio: "虚拟偶像团体主推，跨语言翻唱与直播互动两栖。",
    gradient: "linear-gradient(135deg, #8B5CF6 0%, #E8FF8B 100%)",
    shape: "mesh",
    initial: "A",
    accent: "#8B5CF6",
    tags: ["偶像", "翻唱", "直播"],
    voices: [
      { id: "v-aria-a", name: "Aria·Singing", tone: "高音 · 通透" },
    ],
  },
  {
    id: "p-07",
    index: "07",
    name: "李白（数字版）",
    gender: "男性",
    style: "历史人物",
    languages: ["中文（普通话）"],
    age: "30s",
    rating: 4.78,
    vibe: "飘逸、豪放、诗意",
    bio: "盛唐诗人数字复活，可互动、可讲解、可吟诗作画。",
    gradient: "linear-gradient(160deg, #1A1A1F 0%, #FF6B4A 60%, #E8FF8B 100%)",
    shape: "tape",
    initial: "李",
    accent: "#FF6B4A",
    tags: ["文化", "文旅", "古风"],
    voices: [
      { id: "v-li-a", name: "太白·吟咏", tone: "中音 · 古韵" },
    ],
  },
  {
    id: "p-08",
    index: "08",
    name: "Nova",
    gender: "中性",
    style: "未来幻想",
    languages: ["英语（美式）", "日语", "阿拉伯语"],
    age: "20s",
    rating: 4.88,
    hot: true,
    vibe: "空灵、神秘、超现实",
    bio: "科幻电影预告与游戏 CG 旁白的常客。",
    gradient: "linear-gradient(135deg, #0A0A0B 0%, #8B5CF6 60%, #E8FF8B 100%)",
    shape: "split",
    initial: "N",
    accent: "#8B5CF6",
    tags: ["科幻", "游戏", "CG"],
    voices: [
      { id: "v-nova-a", name: "Nova·Ethereal", tone: "高音 · 空灵" },
    ],
  },
  {
    id: "p-09",
    index: "09",
    name: "陈暖",
    gender: "女性",
    style: "亲和邻家",
    languages: ["中文（普通话）"],
    age: "30s",
    rating: 4.6,
    vibe: "温柔、慢热、治愈系",
    bio: "心理咨询 / 冥想 App 的标准嗓音。",
    gradient: "linear-gradient(150deg, #F2FFB8 0%, #FF8770 50%, #1A1A1F 100%)",
    shape: "blot",
    initial: "陈",
    accent: "#E8FF8B",
    tags: ["心理", "冥想", "ASMR"],
    voices: [
      { id: "v-chen-a", name: "暖·低语", tone: "中低音 · 治愈" },
    ],
  },
  {
    id: "p-10",
    index: "10",
    name: "Marcus",
    gender: "男性",
    style: "商业精英",
    languages: ["英语（美式）", "英语（英式）", "西班牙语"],
    age: "40s",
    rating: 4.7,
    vibe: "笃定、有压迫感",
    bio: "跨国路演与产品发布会的御用男主。",
    gradient: "linear-gradient(135deg, #0F0F12 0%, #1A1A1F 50%, #2E2E36 100%)",
    shape: "halo",
    initial: "M",
    accent: "#E8FF8B",
    tags: ["路演", "发布会", "英文"],
    voices: [
      { id: "v-mar-a", name: "Marcus·Boom", tone: "中低音 · 力量" },
    ],
  },
  {
    id: "p-11",
    index: "11",
    name: "韩咩咩",
    gender: "女性",
    style: "潮流先锋",
    languages: ["韩语", "中文（普通话）"],
    age: "20s",
    rating: 4.65,
    hot: true,
    vibe: "甜美、Z 世代、节奏强",
    bio: "美妆 + 街拍内容矩阵的核心面孔。",
    gradient: "linear-gradient(135deg, #FF8770 0%, #E8FF8B 100%)",
    shape: "stripe",
    initial: "H",
    accent: "#FF8770",
    tags: ["美妆", "韩系", "潮流"],
    voices: [
      { id: "v-han-a", name: "咩咩·Sweet", tone: "高音 · 甜" },
    ],
  },
  {
    id: "p-12",
    index: "12",
    name: "Yara",
    gender: "女性",
    style: "未来幻想",
    languages: ["阿拉伯语", "英语（美式）"],
    age: "30s",
    rating: 4.8,
    vibe: "高冷、未来女王",
    bio: "奢侈品大片与高端时尚发布的常驻主角。",
    gradient: "linear-gradient(150deg, #070708 0%, #1A1A1F 40%, #8B5CF6 100%)",
    shape: "orbit",
    initial: "Y",
    accent: "#8B5CF6",
    tags: ["时尚", "奢侈品", "高奢"],
    voices: [
      { id: "v-yara-a", name: "Yara·Cold", tone: "中音 · 高冷" },
    ],
  },
];

export const allLanguages: Language[] = [
  "中文（普通话）",
  "中文（粤语）",
  "英语（美式）",
  "英语（英式）",
  "日语",
  "韩语",
  "西班牙语",
  "阿拉伯语",
];

export const allStyles: Style[] = [
  "商业精英",
  "潮流先锋",
  "学术专家",
  "亲和邻家",
  "银发知性",
  "虚拟偶像",
  "历史人物",
  "未来幻想",
];

export const allGenders: Gender[] = ["女性", "男性", "中性"];
export const allAges: Age[] = ["20s", "30s", "40s", "50s+"];

export const getPersonaById = (id: string | null) =>
  personas.find((p) => p.id === id) ?? null;
