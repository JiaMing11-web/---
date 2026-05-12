"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEcho } from "@/components/echo-shell";

const tasks = ["认知模型", "记忆图谱润色", "动效节奏", "决策链路"];
const ideas = ["界面作为活系统", "通过可见因果建立信任", "少一点对话，多一点主动适应"];

export default function DynamicWorkspace() {
  const { state } = useEcho();
  const focusMode = state.id === "deep-focus";
  const creativeMode = state.id === "creative-flow";
  const fragmented = state.id === "fragmented-attention";

  return (
    <motion.section
      layout
      className={`min-h-[700px] overflow-hidden rounded-[34px] p-6 sm:p-8 ${
        focusMode ? "bg-[#111417] text-white" : "glass"
      }`}
      transition={{ duration: 0.7 }}
    >
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className={focusMode ? "text-sm text-white/50" : "text-sm text-[#69717c]"}>
            动态工作区
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">
            工作区正在根据你的认知状态改变形态。
          </h1>
        </div>
        <div
          className={`rounded-full px-4 py-2 text-sm ${
            focusMode ? "bg-white/10 text-white/70" : "bg-white/55 text-[#69717c]"
          }`}
        >
          {state.atmosphere}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={state.id}
          initial={{ opacity: 0, scale: 0.98, filter: "blur(12px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 0.98, filter: "blur(12px)" }}
          transition={{ duration: 0.55 }}
          className={
            creativeMode
              ? "grid gap-5 lg:grid-cols-[1fr_1fr_0.8fr]"
              : fragmented
                ? "grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
                : "grid gap-5 lg:grid-cols-[1.1fr_0.9fr]"
          }
        >
          <div
            className={`rounded-[30px] p-6 ${
              focusMode ? "bg-white/[0.06]" : "border border-white/60 bg-white/48"
            } ${creativeMode ? "lg:col-span-2" : ""}`}
          >
            <p className={focusMode ? "text-sm text-white/45" : "text-sm text-[#69717c]"}>
              主工作面
            </p>
            <h2 className="mt-5 text-3xl font-semibold">
              {focusMode
                ? "一个想法，一个工作面。"
                : creativeMode
                  ? "为分支想法打开画布。"
                  : fragmented
                    ? "微行动，快速闭环。"
                    : "平衡型工作区。"}
            </h2>
            <div className="mt-8 grid gap-3">
              {(fragmented ? tasks : tasks.slice(0, focusMode ? 1 : 3)).map((task, index) => (
                <motion.div
                  key={task}
                  className={`rounded-[22px] p-4 ${
                    focusMode ? "bg-white/[0.07]" : "border border-white/60 bg-white/55"
                  }`}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.07 }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-semibold">{task}</span>
                    <span style={{ color: state.accent }}>{fragmented ? "8 分钟" : "优先"}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {!focusMode && (
            <div className="rounded-[30px] border border-white/60 bg-white/48 p-6">
              <p className="text-sm text-[#69717c]">自适应区域</p>
              <div className="mt-6 grid gap-3">
                {ideas.map((idea, index) => (
                  <motion.div
                    key={idea}
                    className="rounded-[22px] bg-white/58 p-4"
                    animate={{ x: creativeMode ? [0, index * 12, 0] : 0 }}
                    transition={{ repeat: creativeMode ? Infinity : 0, duration: 5 + index }}
                  >
                    <p className="text-lg font-semibold">{idea}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {creativeMode && (
            <div className="rounded-[30px] border border-white/60 bg-white/48 p-6">
              <p className="text-sm text-[#69717c]">浮动捕捉</p>
              <div className="mt-8 h-56 rounded-[28px] border border-dashed border-[#15171a]/15 bg-white/38 p-5">
                <p className="text-2xl font-semibold">新关系：系统氛围 + 决策透明度</p>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </motion.section>
  );
}
