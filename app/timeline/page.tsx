"use client";

import { motion } from "framer-motion";
import { useEcho } from "@/components/echo-shell";
import { timeline } from "@/lib/echo-data";

export default function CognitiveTimeline() {
  const { state } = useEcho();

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
      <section className="glass quiet-grid overflow-hidden rounded-[34px] p-6 sm:p-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-[#69717c]">认知时间轴</p>
            <h1 className="mt-3 max-w-2xl text-4xl font-semibold leading-tight sm:text-6xl">
              一天中的认知节奏正在形成可读模式。
            </h1>
          </div>
          <div className="rounded-full bg-white/55 px-4 py-2 text-sm text-[#69717c] backdrop-blur-xl">
            高峰窗口 09:40 - 11:20
          </div>
        </div>

        <div className="relative h-[430px]">
          <div className="absolute inset-x-0 top-1/2 h-px bg-[#15171a]/10" />
          {timeline.map((item, index) => {
            const left = `${(index / (timeline.length - 1)) * 100}%`;
            const height = item.focus * 3.2;
            return (
              <motion.div
                key={item.time}
                className="absolute bottom-12 w-[12%] min-w-20 -translate-x-1/2"
                style={{ left }}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.55 }}
              >
                <motion.div
                  className="mx-auto w-3 rounded-full"
                  style={{ background: index === 1 || index === 2 ? state.accent : "rgba(21,23,26,0.26)" }}
                  initial={{ height: 0 }}
                  animate={{ height }}
                  transition={{ duration: 0.75, delay: index * 0.08 }}
                />
                <div className="mt-4 rounded-[18px] bg-white/55 p-3 text-center backdrop-blur-xl">
                  <p className="text-sm font-semibold">{item.time}</p>
                  <p className="mt-1 text-xs text-[#69717c]">{item.state}</p>
                </div>
              </motion.div>
            );
          })}
          <motion.div
            className="absolute left-[24%] top-10 rounded-[26px] border border-white/70 bg-white/65 p-5 shadow-glass backdrop-blur-2xl"
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
          >
            <p className="text-xs text-[#69717c]">模式识别</p>
            <p className="mt-2 max-w-sm text-xl font-semibold">
              你的最佳认知清晰时间通常出现在上午 9:40 - 11:20。
            </p>
          </motion.div>
        </div>
      </section>

      <aside className="grid gap-5">
        {["专注波动", "情绪节奏", "注意力质量", "工作效率周期"].map((label, index) => (
          <motion.div
            key={label}
            className="glass rounded-[28px] p-5"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 }}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-[#69717c]">{label}</span>
              <span className="text-sm font-semibold">{72 + index * 5}%</span>
            </div>
            <div className="flex h-16 items-end gap-1.5">
              {timeline.map((item) => (
                <motion.span
                  key={`${label}-${item.time}`}
                  className="flex-1 rounded-full"
                  style={{ background: state.accent }}
                  initial={{ height: 4, opacity: 0.25 }}
                  animate={{ height: `${Math.max(16, item.focus - index * 8)}%`, opacity: 0.28 + item.focus / 140 }}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </aside>
    </div>
  );
}
