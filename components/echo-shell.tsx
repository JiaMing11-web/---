"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { CognitiveState, CognitiveStateId, navItems, states } from "@/lib/echo-data";

type EchoContextValue = {
  state: CognitiveState;
  setStateId: (id: CognitiveStateId) => void;
  pulse: number;
};

const EchoContext = createContext<EchoContextValue | null>(null);

export function useEcho() {
  const value = useContext(EchoContext);
  if (!value) {
    throw new Error("useEcho must be used inside EchoShell");
  }
  return value;
}

export function EchoShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [stateId, setStateId] = useState<CognitiveStateId>("deep-focus");
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const stateTimer = window.setInterval(() => {
      setStateId((current) => {
        const index = states.findIndex((item) => item.id === current);
        return states[(index + 1) % states.length].id;
      });
    }, 9000);
    const pulseTimer = window.setInterval(() => setPulse((value) => value + 1), 1400);
    return () => {
      window.clearInterval(stateTimer);
      window.clearInterval(pulseTimer);
    };
  }, []);

  const state = useMemo(
    () => states.find((item) => item.id === stateId) ?? states[0],
    [stateId]
  );

  if (pathname === "/showcase") {
    return (
      <EchoContext.Provider value={{ state, setStateId, pulse }}>
        <main className="min-h-screen bg-[#111417]">{children}</main>
      </EchoContext.Provider>
    );
  }

  return (
    <EchoContext.Provider value={{ state, setStateId, pulse }}>
      <main className="relative min-h-screen overflow-hidden px-4 py-4 text-[#15171a] sm:px-6 lg:px-8">
        <motion.div
          className="pointer-events-none fixed inset-0"
          animate={{
            background: `radial-gradient(circle at 22% 16%, ${state.soft}, transparent 30rem), radial-gradient(circle at 82% 12%, rgba(232,108,93,0.08), transparent 24rem)`
          }}
          transition={{ duration: 1.2 }}
        />
        <div className="relative mx-auto flex min-h-[calc(100vh-2rem)] w-full max-w-7xl flex-col">
          <header className="mb-6 flex flex-col gap-4 sm:mb-8 lg:flex-row lg:items-center lg:justify-between">
            <Link href="/" className="flex items-center gap-3">
              <motion.span
                className="relative grid h-10 w-10 place-items-center rounded-full bg-[#15171a] text-sm font-semibold text-white shadow-glow"
                animate={{ boxShadow: `0 0 ${24 + (pulse % 3) * 8}px ${state.soft}` }}
              >
                E
                <span
                  className="absolute -right-1 -top-1 h-3 w-3 rounded-full"
                  style={{ backgroundColor: state.accent }}
                />
              </motion.span>
              <span>
                <span className="block text-lg font-semibold tracking-[0.02em]">Echo</span>
                <span className="block text-xs text-[#69717c]">AI 认知陪伴系统</span>
              </span>
            </Link>
            <nav className="no-scrollbar flex gap-2 overflow-x-auto rounded-full border border-white/60 bg-white/40 p-1 backdrop-blur-2xl">
              {navItems.map((item) => {
                const active = item.href === pathname;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="relative whitespace-nowrap rounded-full px-3 py-2 text-xs font-medium text-[#69717c] transition hover:text-[#15171a] sm:px-4"
                  >
                    {active && (
                      <motion.span
                        layoutId="active-nav"
                        className="absolute inset-0 rounded-full bg-[#15171a]"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      />
                    )}
                    <span className={active ? "relative text-white" : "relative"}>
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </nav>
          </header>

          <section className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="glass rounded-[28px] px-5 py-4">
              <div className="mb-2 flex items-center gap-2 text-xs uppercase text-[#69717c]">
                <motion.span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: state.accent }}
                  animate={{ scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ repeat: Infinity, duration: state.tempo * 1.8 }}
                />
                实时认知状态
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={state.id}
                  initial={{ opacity: 0, y: 8, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -8, filter: "blur(8px)" }}
                  transition={{ duration: 0.45 }}
                >
                  <div className="text-2xl font-semibold">{state.label}</div>
                  <div className="mt-1 max-w-2xl text-sm text-[#69717c]">{state.signal}</div>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="no-scrollbar flex gap-2 overflow-x-auto rounded-full bg-white/35 p-1 backdrop-blur-2xl">
              {states.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setStateId(item.id)}
                  className="whitespace-nowrap rounded-full px-3 py-2 text-xs font-medium transition"
                  style={{
                    background: item.id === state.id ? item.accent : "rgba(255,255,255,0.34)",
                    color: item.id === state.id ? "#fff" : "#69717c"
                  }}
                >
                  {item.short}
                </button>
              ))}
            </div>
          </section>

          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1"
          >
            {children}
          </motion.div>
        </div>
      </main>
    </EchoContext.Provider>
  );
}

export function MetricRing({
  label,
  value,
  color
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="glass rounded-[24px] p-4">
      <div className="mb-4 flex items-center justify-between text-xs text-[#69717c]">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-[#15171a]/10">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
