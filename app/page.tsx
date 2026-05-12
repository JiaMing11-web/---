"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MetricRing, useEcho } from "@/components/echo-shell";
import { recommendations } from "@/lib/echo-data";

export default function AdaptiveHome() {
  const { state, pulse } = useEcho();
  const visibleCards =
    state.id === "mental-fatigue" ? recommendations.slice(0, 2) : recommendations;
  const columnClass =
    state.id === "exploration" || state.id === "creative-flow"
      ? "lg:grid-cols-[1.15fr_0.85fr]"
      : "lg:grid-cols-[0.92fr_1.08fr]";

  return (
    <div className={`grid gap-5 ${columnClass}`}>
      <motion.section
        layout
        className="glass min-h-[520px] rounded-[34px] p-6 sm:p-8"
        transition={{ duration: 0.55 }}
      >
        <div className="flex flex-col gap-8">
          <div>
            <p className="text-sm text-[#69717c]">自适应首页</p>
            <AnimatePresence mode="wait">
              <motion.h1
                key={state.id}
                initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -16, filter: "blur(10px)" }}
                transition={{ duration: 0.55 }}
                className={`mt-4 max-w-3xl font-semibold leading-[1.02] ${
                  state.id === "mental-fatigue"
                    ? "text-5xl sm:text-6xl"
                    : "text-4xl sm:text-6xl lg:text-7xl"
                }`}
              >
                {state.short}下的界面正在重新组织。
              </motion.h1>
            </AnimatePresence>
          </div>

          <motion.div
            layout
            className={`grid gap-3 ${
              state.density === "compressed" ? "grid-cols-3" : "grid-cols-1 sm:grid-cols-3"
            }`}
          >
            <MetricRing label="专注力" value={state.focus} color={state.accent} />
            <MetricRing label="能量" value={state.energy} color="#e86c5d" />
            <MetricRing label="清晰度" value={state.clarity} color="#5f83d9" />
          </motion.div>

          <motion.div
            layout
            className="rounded-[28px] border border-white/60 bg-white/45 p-5 backdrop-blur-xl"
          >
            <div className="mb-3 flex items-center justify-between text-xs text-[#69717c]">
              <span>AI 系统观察</span>
              <span>{String(1204 + pulse * 7).slice(-4)} 个信号</span>
            </div>
            <p className="text-xl leading-relaxed text-[#262b31]">{state.text}</p>
          </motion.div>
        </div>
      </motion.section>

      <motion.section layout className="grid gap-5">
        <div className="glass rounded-[30px] p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">动态推荐</h2>
            <span className="rounded-full px-3 py-1 text-xs text-white" style={{ background: state.accent }}>
              {state.densityLabel}
            </span>
          </div>
          <motion.div layout className="grid gap-3">
            <AnimatePresence>
              {visibleCards.map((item, index) => (
                <motion.article
                  layout
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-[22px] border border-white/60 bg-white/50 p-4"
                >
                  <div className="mb-3 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#69717c]">{item.type}</p>
                      <h3 className="mt-1 text-base font-semibold">{item.title}</h3>
                    </div>
                    <span className="text-sm font-semibold" style={{ color: state.accent }}>
                      {item.score}
                    </span>
                  </div>
                  <p className="text-sm leading-6 text-[#69717c]">{item.body}</p>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="glass rounded-[30px] p-5">
            <p className="text-xs text-[#69717c]">长期记忆</p>
            <p className="mt-4 text-2xl font-semibold">AI 原生体验已连续出现 14 天。</p>
            <p className="mt-3 text-sm leading-6 text-[#69717c]">
              Echo 将它标记为长期兴趣，并提高相关知识节点、案例和未完成想法的权重。
            </p>
          </div>
          <div className="glass rounded-[30px] p-5">
            <p className="text-xs text-[#69717c]">自适应任务</p>
            <p className="mt-4 text-2xl font-semibold">{state.recommendationLogic}</p>
            <p className="mt-3 text-sm leading-6 text-[#69717c]">{state.layout}</p>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
