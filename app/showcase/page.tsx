const screens = [
  {
    title: "01 自适应首页",
    subtitle: "实时认知状态、动态推荐、长期记忆提醒",
    href: "/"
  },
  {
    title: "02 认知时间轴",
    subtitle: "行为节奏、清晰窗口、状态切换分析",
    href: "/timeline"
  },
  {
    title: "03 AI 记忆图谱",
    subtitle: "长期目标、重复兴趣、未完成意图",
    href: "/memory"
  },
  {
    title: "04 动态工作区",
    subtitle: "状态驱动的工作区形态与交互密度",
    href: "/workspace"
  },
  {
    title: "05 AI 决策中心",
    subtitle: "透明系统决策、触发原因、置信度与证据",
    href: "/decision"
  }
];

export default function ShowcasePage() {
  return (
    <div className="min-h-screen rounded-[34px] bg-[#111417] px-6 py-8 text-white sm:px-10">
      <header className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm tracking-[0.18em] text-white/45">Echo 系统案例</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-[0.98] sm:text-7xl">
            AI 原生认知陪伴系统
          </h1>
        </div>
        <p className="max-w-md text-base leading-7 text-white/55">
          一个由状态驱动的界面系统：布局、密度、节奏与推荐都会根据模拟认知信号动态变化。
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-12">
        {screens.map((screen, index) => (
          <article
            key={screen.href}
            className={`overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.06] shadow-2xl ${
              index === 0 || index === 3 ? "lg:col-span-7" : "lg:col-span-5"
            } ${index === 2 ? "lg:col-span-12" : ""}`}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <h2 className="text-base font-semibold">{screen.title}</h2>
                <p className="mt-1 text-xs text-white/45">{screen.subtitle}</p>
              </div>
              <span className="h-2.5 w-2.5 rounded-full bg-[#2bb39f]" />
            </div>
            <div className="relative h-[430px] overflow-hidden bg-[#f7f6f1]">
              <iframe
                title={screen.title}
                src={screen.href}
                className="pointer-events-none absolute left-0 top-0 h-[1000px] w-[1440px] origin-top-left scale-[0.48] border-0 lg:scale-[0.54]"
              />
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
