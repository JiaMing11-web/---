export type CognitiveStateId =
  | "deep-focus"
  | "exploration"
  | "mental-fatigue"
  | "fragmented-attention"
  | "creative-flow"
  | "reflective-mode";

export type CognitiveState = {
  id: CognitiveStateId;
  label: string;
  short: string;
  signal: string;
  atmosphere: string;
  density: "spacious" | "balanced" | "compressed";
  densityLabel: string;
  tempo: number;
  focus: number;
  energy: number;
  clarity: number;
  accent: string;
  soft: string;
  text: string;
  layout: string;
  recommendationLogic: string;
  decision: string;
};

export const states: CognitiveState[] = [
  {
    id: "deep-focus",
    label: "深度专注",
    short: "深度专注",
    signal: "连续阅读 38 分钟，窗口切换频率明显下降。",
    atmosphere: "低噪沉浸",
    density: "spacious",
    densityLabel: "低干扰",
    tempo: 0.9,
    focus: 92,
    energy: 76,
    clarity: 88,
    accent: "#2bb39f",
    soft: "rgba(43, 179, 159, 0.14)",
    text: "系统正在收窄信息入口，只保留高价值的深度任务、长期目标与必要提醒。",
    layout: "单列沉浸布局，隐藏低优先级模块，增强段落呼吸感。",
    recommendationLogic: "优先呈现长期项目、深度阅读与低打断任务。",
    decision: "检测到认知清晰度提升 18%，界面已切换至深度专注模式。"
  },
  {
    id: "exploration",
    label: "探索状态",
    short: "探索状态",
    signal: "跨主题浏览增加，灵感保存频率上升。",
    atmosphere: "宽域探索",
    density: "balanced",
    densityLabel: "均衡密度",
    tempo: 1.15,
    focus: 68,
    energy: 82,
    clarity: 73,
    accent: "#5f83d9",
    soft: "rgba(95, 131, 217, 0.15)",
    text: "系统扩大信息宽度，让相邻主题、弱关联线索和新想法浮出水面。",
    layout: "扩展网格布局，增加灵感卡片和横向浏览区域。",
    recommendationLogic: "优先呈现新主题、反常识片段与跨领域连接。",
    decision: "检测到探索行为增强，系统打开更宽的信息视野。"
  },
  {
    id: "mental-fatigue",
    label: "精神疲劳",
    short: "精神疲劳",
    signal: "回读次数升高，任务完成间隔变长。",
    atmosphere: "柔和恢复",
    density: "spacious",
    densityLabel: "轻负荷",
    tempo: 0.72,
    focus: 44,
    energy: 31,
    clarity: 48,
    accent: "#d6a84f",
    soft: "rgba(214, 168, 79, 0.18)",
    text: "系统降低认知负荷，放大关键信息，减少并行内容与视觉压力。",
    layout: "大字号低密度布局，只保留恢复型任务与轻量回顾。",
    recommendationLogic: "优先呈现短任务、休息窗口与无需高判断的内容。",
    decision: "检测到精神负荷持续上升，界面已进入低压力模式。"
  },
  {
    id: "fragmented-attention",
    label: "注意力碎片化",
    short: "注意力碎片化",
    signal: "窗口切换密集，单任务停留低于 90 秒。",
    atmosphere: "快速模块",
    density: "compressed",
    densityLabel: "紧凑模式",
    tempo: 1.32,
    focus: 39,
    energy: 58,
    clarity: 42,
    accent: "#e86c5d",
    soft: "rgba(232, 108, 93, 0.14)",
    text: "系统把复杂任务切成小块，提供快速闭环和低摩擦入口。",
    layout: "紧凑模块布局，任务被拆成 5-8 分钟行动单元。",
    recommendationLogic: "优先呈现速决任务、快速整理与低上下文切换成本内容。",
    decision: "检测到注意力碎片化，任务结构已切换为微行动模式。"
  },
  {
    id: "creative-flow",
    label: "创意流",
    short: "创意流",
    signal: "草稿增长迅速，关联笔记命中率提升。",
    atmosphere: "开放画布",
    density: "balanced",
    densityLabel: "灵感密度",
    tempo: 1.24,
    focus: 81,
    energy: 86,
    clarity: 79,
    accent: "#a06bdc",
    soft: "rgba(160, 107, 220, 0.13)",
    text: "系统释放画布空间，让想法以自由节点的形式生成、连接和重组。",
    layout: "自由画布布局，灵感区域浮动，保留快速捕获通道。",
    recommendationLogic: "优先呈现未完成想法、相似灵感与组合式创作材料。",
    decision: "检测到创意生成速度上升，界面已切换至开放画布。"
  },
  {
    id: "reflective-mode",
    label: "反思状态",
    short: "反思状态",
    signal: "夜间复盘开启，低速阅读与标注增加。",
    atmosphere: "平静整理",
    density: "spacious",
    densityLabel: "留白模式",
    tempo: 0.82,
    focus: 70,
    energy: 52,
    clarity: 77,
    accent: "#4d9b7f",
    soft: "rgba(77, 155, 127, 0.15)",
    text: "系统从执行转向意义整理，突出模式、记忆和长期线索。",
    layout: "时间感布局，强调总结、回看和慢速判断。",
    recommendationLogic: "优先呈现复盘、长期记忆、目标校准与情绪节奏。",
    decision: "检测到反思信号增强，系统提升记忆整理和模式解释权重。"
  }
];

export const navItems = [
  { href: "/", label: "自适应首页" },
  { href: "/timeline", label: "认知时间轴" },
  { href: "/memory", label: "AI 记忆图谱" },
  { href: "/workspace", label: "动态工作区" },
  { href: "/decision", label: "AI 决策中心" }
];

export const recommendations = [
  {
    title: "重构认知模型",
    type: "深度工作",
    score: 94,
    body: "把当前目标从“对话记录”重构为“系统行为”，形成更稳定的个人认知路径。"
  },
  {
    title: "捕捉弱信号",
    type: "探索线索",
    score: 87,
    body: "连接 Apple Intelligence、Arc 与 Notion AI 的交互共性，提取可迁移的系统设计模式。"
  },
  {
    title: "恢复注意力",
    type: "低负荷任务",
    score: 81,
    body: "把当前任务降级为 7 分钟闭环，只保留一个明确出口和一个下一步动作。"
  },
  {
    title: "记忆综合",
    type: "反思整理",
    score: 89,
    body: "从最近 12 次保存记录中提取重复兴趣、未完成意图和长期目标线索。"
  }
];

export const timeline = [
  { time: "08:20", state: "反思整理", focus: 61, energy: 48, mood: "平静" },
  { time: "09:40", state: "深度专注", focus: 91, energy: 74, mood: "清晰" },
  { time: "11:20", state: "深度专注", focus: 88, energy: 71, mood: "稳定" },
  { time: "13:10", state: "探索状态", focus: 66, energy: 79, mood: "好奇" },
  { time: "15:35", state: "碎片注意", focus: 42, energy: 55, mood: "分散" },
  { time: "17:50", state: "创意流", focus: 79, energy: 83, mood: "开放" },
  { time: "21:10", state: "反思状态", focus: 69, energy: 50, mood: "安静" }
];

export const memoryNodes = [
  { id: "os", label: "AI 操作系统", group: "goal", x: 50, y: 42, size: 92 },
  { id: "personal-system", label: "个人系统", group: "goal", x: 29, y: 24, size: 64 },
  { id: "ux", label: "AI 原生体验", group: "interest", x: 68, y: 20, size: 70 },
  { id: "motion", label: "动效语法", group: "behavior", x: 76, y: 56, size: 56 },
  { id: "trust", label: "可信逻辑", group: "intent", x: 56, y: 72, size: 62 },
  { id: "focus", label: "专注仪式", group: "behavior", x: 23, y: 62, size: 54 },
  { id: "notes", label: "未完成笔记", group: "intent", x: 41, y: 80, size: 48 },
  { id: "design", label: "安静未来设计", group: "interest", x: 84, y: 34, size: 50 }
];

export const memoryLinks = [
  ["os", "personal-system"],
  ["os", "ux"],
  ["os", "motion"],
  ["os", "trust"],
  ["personal-system", "focus"],
  ["focus", "notes"],
  ["trust", "notes"],
  ["ux", "design"],
  ["motion", "design"],
  ["motion", "notes"]
];

export const decisions = [
  {
    trigger: "阅读连续性提升",
    evidence: "过去 38 分钟内页面切换次数下降 46%。",
    action: "隐藏低权重推荐，只保留 1 个主任务和 1 个长期目标提醒。",
    confidence: 92
  },
  {
    trigger: "回读与暂停增加",
    evidence: "最近 12 分钟出现 5 次重复滚动，说明理解成本上升。",
    action: "增大字号，降低内容密度，并减少并列模块数量。",
    confidence: 84
  },
  {
    trigger: "跨主题采样变强",
    evidence: "保存内容覆盖 4 个主题簇，弱关联点击率提升。",
    action: "打开探索布局，加入相邻主题和弱关联卡片。",
    confidence: 88
  },
  {
    trigger: "快速切换窗口",
    evidence: "单任务平均停留 72 秒，注意力出现明显碎片化。",
    action: "拆解为微任务，并缩短动效反馈与操作路径。",
    confidence: 79
  }
];
