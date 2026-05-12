"use client";

import { motion } from "framer-motion";
import { useEcho } from "@/components/echo-shell";
import { decisions } from "@/lib/echo-data";

export default function DecisionCenter() {
  const { state } = useEcho();

  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
      <section className="glass rounded-[34px] p-6 sm:p-8">
        <p className="text-sm text-[#69717c]">AI 决策中心</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-6xl">
          Echo 会解释每一次界面改变的原因。
        </h1>
        <motion.div
          className="mt-10 rounded-[30px] p-6 text-white"
          style={{ background: state.accent }}
          animate={{ opacity: [0.92, 1, 0.92] }}
          transition={{ repeat: Infinity, duration: state.tempo * 3 }}
        >
          <p className="text-sm text-white/70">当前系统决策</p>
          <p className="mt-4 text-3xl font-semibold leading-tight">{state.decision}</p>
        </motion.div>
        <div className="mt-5 rounded-[28px] border border-white/60 bg-white/45 p-5">
          <p className="text-xs text-[#69717c]">界面变化</p>
          <p className="mt-3 text-xl font-semibold">{state.layout}</p>
        </div>
        <div className="mt-5 rounded-[28px] border border-white/60 bg-white/45 p-5">
          <p className="text-xs text-[#69717c]">推荐依据</p>
          <p className="mt-3 text-xl font-semibold">{state.recommendationLogic}</p>
        </div>
      </section>

      <section className="grid gap-4">
        {decisions.map((item, index) => (
          <motion.article
            key={item.trigger}
            className="glass rounded-[30px] p-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
          >
            <div className="mb-5 flex items-start justify-between gap-5">
              <div>
                <p className="text-xs text-[#69717c]">触发原因</p>
                <h2 className="mt-2 text-2xl font-semibold">{item.trigger}</h2>
              </div>
              <span className="rounded-full px-3 py-1 text-sm text-white" style={{ background: state.accent }}>
                {item.confidence}%
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[22px] border border-white/60 bg-white/45 p-4">
                <p className="text-xs text-[#69717c]">判断证据</p>
                <p className="mt-2 text-sm leading-6">{item.evidence}</p>
              </div>
              <div className="rounded-[22px] border border-white/60 bg-white/45 p-4">
                <p className="text-xs text-[#69717c]">系统动作</p>
                <p className="mt-2 text-sm leading-6">{item.action}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </section>
    </div>
  );
}
