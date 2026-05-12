"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { useEcho } from "@/components/echo-shell";
import { memoryLinks, memoryNodes } from "@/lib/echo-data";

export default function MemoryGraph() {
  const { state } = useEcho();
  const [active, setActive] = useState("os");
  const activeNode = useMemo(
    () => memoryNodes.find((node) => node.id === active) ?? memoryNodes[0],
    [active]
  );

  return (
    <section className="glass relative min-h-[700px] overflow-hidden rounded-[34px] p-6 sm:p-8">
      <div className="relative z-10 flex flex-col gap-3 lg:max-w-xl">
        <p className="text-sm text-[#69717c]">AI 记忆图谱</p>
        <h1 className="text-4xl font-semibold leading-tight sm:text-6xl">
          长期记忆不是列表，而是一张会呼吸的认知地图。
        </h1>
      </div>

      <div className="absolute inset-0">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {memoryLinks.map(([from, to]) => {
            const a = memoryNodes.find((node) => node.id === from);
            const b = memoryNodes.find((node) => node.id === to);
            if (!a || !b) return null;
            return (
              <motion.line
                key={`${from}-${to}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={state.accent}
                strokeWidth="0.16"
                strokeOpacity="0.36"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1 }}
              />
            );
          })}
        </svg>
        {memoryNodes.map((node, index) => (
          <motion.button
            key={node.id}
            type="button"
            onMouseEnter={() => setActive(node.id)}
            className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-white/55 text-center text-xs font-semibold shadow-glass backdrop-blur-2xl"
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              width: node.size,
              height: node.size
            }}
            animate={{
              y: [0, -8 - index * 0.5, 0],
              boxShadow:
                active === node.id
                  ? `0 0 0 10px ${state.soft}, 0 24px 60px rgba(24,32,44,0.15)`
                  : "0 18px 48px rgba(24,32,44,0.09)"
            }}
            transition={{ repeat: Infinity, duration: 5 + index * 0.2 }}
          >
            <span className="max-w-[80px] px-2 leading-tight">{node.label}</span>
          </motion.button>
        ))}
      </div>

      <motion.aside
        key={activeNode.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute bottom-6 left-6 right-6 z-10 rounded-[28px] border border-white/70 bg-white/68 p-5 backdrop-blur-2xl lg:left-auto lg:w-[360px]"
      >
        <p className="text-xs text-[#69717c]">当前记忆节点</p>
        <h2 className="mt-3 text-2xl font-semibold">{activeNode.label}</h2>
        <p className="mt-3 text-sm leading-6 text-[#69717c]">
          该节点关联长期目标、重复兴趣与未完成意图。当前状态下，Echo 将它的权重提升到{" "}
          {Math.round(state.clarity * 0.9)}%。
        </p>
      </motion.aside>
    </section>
  );
}
