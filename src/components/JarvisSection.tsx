"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, RotateCcw, Sparkles } from "lucide-react";
import { JARVIS_DEMO_DATA } from "@/data/content";
import { Eyebrow } from "./Eyebrow";
import { ParticleTerrain } from "./ParticleTerrain";
import { Reveal } from "./Reveal";

const AGENT_NODES = [
  { label: "Content", color: "#A99AF4" },
  { label: "Performance", color: "#85B6F9" },
  { label: "SEO", color: "#83CEAC" },
  { label: "GEO", color: "#ECA5C4" },
  { label: "Landing Pages", color: "#F2BC79" },
];

export function JarvisSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(4);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>(
    JARVIS_DEMO_DATA.recommendedTasks.map((t) => t.id)
  );
  const [planSaved, setPlanSaved] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const runSequence = () => {
    clearTimers();
    setPlanSaved(false);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setStage(4);
      return;
    }
    setStage(1);
    timersRef.current.push(window.setTimeout(() => setStage(2), 700));
    timersRef.current.push(window.setTimeout(() => setStage(3), 1450));
    timersRef.current.push(window.setTimeout(() => setStage(4), 2200));
  };

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasPlayed) {
          setHasPlayed(true);
          runSequence();
        }
      },
      { threshold: 0.22 }
    );
    io.observe(node);
    return () => {
      io.disconnect();
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasPlayed]);

  const toggleTask = (id: string) => {
    setPlanSaved(false);
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="jarvis"
      ref={sectionRef}
      aria-labelledby="jarvis-heading"
      className="relative overflow-hidden bg-[#111111] py-24 text-white md:py-32 lg:py-[144px]"
    >
      {/* Large silver dotted-wave convergence canvas */}
      <div className="pointer-events-none absolute inset-0">
        <ParticleTerrain
          theme="dark"
          formation="converge"
          horizon={0.22}
          intensity={1.05}
        />
      </div>

      {/* Subtle atmospheric dark vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 45% at 50% 35%, rgba(255,255,255,0.06) 0%, rgba(17,17,17,0.4) 60%, rgba(17,17,17,0.86) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 md:px-12 lg:px-[60px]">
        <Reveal>
          <div className="mx-auto max-w-[740px] text-center">
            <Eyebrow dark>Jarvis</Eyebrow>
            <h2
              id="jarvis-heading"
              className="mt-4 text-[34px] font-medium leading-[1.06] tracking-[-0.04em] text-white md:text-[54px] lg:text-[62px]"
            >
              Meet Jarvis. The intelligence connecting your growth.
            </h2>
            <p className="mx-auto mt-5 max-w-[600px] text-[16px] leading-[1.55] text-white/70 md:text-[18px]">
              Start with a question, a goal or a challenge. Jarvis brings your workspace context together and helps translate it into a coordinated plan.
            </p>
          </div>
        </Reveal>

        {/* Central convergence flow to 5 agent nodes */}
        <div className="mx-auto mt-10 max-w-[920px]" aria-hidden="true">
          <div className="flex flex-col items-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-white" />
              <span className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-white">
                Jarvis Orchestration Hub
              </span>
            </div>
            <div className="h-6 w-px border-l border-dashed border-white/25" />
            <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-5">
              {AGENT_NODES.map((node, idx) => (
                <div
                  key={node.label}
                  className="flex items-center justify-center gap-2 rounded-[10px] border border-white/12 bg-white/[0.05] px-3 py-2 backdrop-blur-sm transition-opacity duration-500"
                  style={{ opacity: stage >= 3 ? 1 : 0.45, transitionDelay: `${idx * 60}ms` }}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: node.color }}
                  />
                  <span className="text-[12px] font-medium text-white/90">{node.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Jarvis Plan Window */}
        <div className="mx-auto mt-8 max-w-[960px] rounded-[18px] border border-white/15 bg-white/[0.04] p-1.5 backdrop-blur-md">
          <div className="overflow-hidden rounded-[14px] border border-white/10 bg-[#17181A]">
            {/* Top prompt bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-white text-[#111111]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-white/50">
                    Demo prompt · Simulated workspace plan
                  </div>
                  <div className="mt-0.5 text-[15px] font-medium text-white sm:text-[16px]">
                    “{JARVIS_DEMO_DATA.prompt}”
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={runSequence}
                className="inline-flex items-center gap-1.5 rounded-[8px] border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[12px] font-medium text-white/85 transition-colors hover:bg-white/12"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replay plan</span>
              </button>
            </div>

            <div className="grid grid-cols-1 divide-y divide-white/10 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              {/* Left: Context + Opportunities */}
              <div className="space-y-5 p-5 lg:col-span-5">
                <div
                  className="transition-all duration-500"
                  style={{
                    opacity: stage >= 1 ? 1 : 0.2,
                    transform: stage >= 1 ? "translateY(0)" : "translateY(8px)",
                  }}
                >
                  <div className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-white/50">
                    01 · Workspace Context Reviewed
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {JARVIS_DEMO_DATA.contextChips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11.5px] text-white/85"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className="transition-all duration-500"
                  style={{
                    opacity: stage >= 2 ? 1 : 0.2,
                    transform: stage >= 2 ? "translateY(0)" : "translateY(8px)",
                  }}
                >
                  <div className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-white/50">
                    02 · Opportunities Identified
                  </div>
                  <ul className="mt-2.5 space-y-2 text-[13px] leading-[1.5] text-white/80">
                    {JARVIS_DEMO_DATA.opportunities.map((opp) => (
                      <li key={opp} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C4C5C7]"
                          aria-hidden="true"
                        />
                        <span>{opp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right: Recommended Tasks + Human Review */}
              <div className="flex flex-col justify-between p-5 lg:col-span-7">
                <div
                  className="transition-all duration-500"
                  style={{
                    opacity: stage >= 3 ? 1 : 0.2,
                    transform: stage >= 3 ? "translateY(0)" : "translateY(8px)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-white/50">
                      03 · Recommended Plan (Select items to approve)
                    </span>
                    <span className="font-mono-label text-[10px] uppercase text-white/60">
                      {selectedIds.length} of {JARVIS_DEMO_DATA.recommendedTasks.length} selected
                    </span>
                  </div>

                  <div className="mt-3 space-y-2">
                    {JARVIS_DEMO_DATA.recommendedTasks.map((task) => {
                      const checked = selectedIds.includes(task.id);
                      return (
                        <label
                          key={task.id}
                          className={`flex cursor-pointer items-start gap-3 rounded-[10px] border p-3 transition-colors ${
                            checked
                              ? "border-white/25 bg-white/[0.07]"
                              : "border-white/10 bg-white/[0.02] opacity-70"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleTask(task.id)}
                            className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/30 accent-white"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className="rounded px-2 py-0.5 text-[10.5px] font-medium"
                                style={{
                                  backgroundColor: task.surface,
                                  color: task.text,
                                }}
                              >
                                {task.channel}
                              </span>
                              <span className="text-[13px] font-medium text-white">
                                {task.title}
                              </span>
                            </div>
                            <p className="mt-1 text-[12px] text-white/65">{task.rationale}</p>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Human Review Step */}
                <div
                  className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 transition-opacity duration-500"
                  style={{ opacity: stage >= 4 ? 1 : 0.3 }}
                >
                  <div className="text-[12.5px] text-white/70">
                    {planSaved ? (
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#83CEAC]">
                        <Check className="h-4 w-4" aria-hidden="true" />
                        Added {selectedIds.length} item{selectedIds.length === 1 ? "" : "s"} to simulated sprint plan
                      </span>
                    ) : (
                      <span>Human review required before tasks enter Schedule or Board.</span>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={selectedIds.length === 0}
                    onClick={() => setPlanSaved(true)}
                    className="inline-flex h-9 items-center justify-center rounded-[8px] bg-white px-4 text-[13px] font-medium text-[#111111] transition-colors hover:bg-[#E5E5E5] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Add selected to simulated plan
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
