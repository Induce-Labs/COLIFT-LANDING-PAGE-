"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { WALKTHROUGH_STEPS } from "@/data/content";
import { Eyebrow } from "./Eyebrow";
import { ProductStage } from "./ProductStage";
import { BrowserFrame } from "./BrowserFrame";
import { Reveal } from "./Reveal";
import { useDemoModal } from "./DemoContext";

export function WorkspaceDemo() {
  const { openDemo } = useDemoModal();
  const [activeIndex, setActiveIndex] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { threshold: 0.2 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  // Gentle auto-advance while in view, stops permanently when user interacts or reduced motion is enabled
  useEffect(() => {
    if (userInteracted || !inView) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WALKTHROUGH_STEPS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [userInteracted, inView]);

  const selectStep = (idx: number) => {
    setUserInteracted(true);
    setActiveIndex(idx);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const count = WALKTHROUGH_STEPS.length;
    let next = activeIndex;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      next = (activeIndex + 1) % count;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      next = (activeIndex - 1 + count) % count;
    } else if (e.key === "Home") {
      next = 0;
    } else if (e.key === "End") {
      next = count - 1;
    } else {
      return;
    }
    e.preventDefault();
    selectStep(next);
    tabRefs.current[next]?.focus();
  };

  const step = WALKTHROUGH_STEPS[activeIndex];

  return (
    <section
      id="walkthrough"
      ref={sectionRef}
      aria-labelledby="walkthrough-heading"
      className="bg-white py-20 md:py-28 lg:py-[136px]"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-12 lg:px-[60px]">
        <Reveal>
          <div className="mx-auto max-w-[740px] text-center">
            <Eyebrow>The platform</Eyebrow>
            <h2
              id="walkthrough-heading"
              className="mt-4 text-[34px] font-medium leading-[1.06] tracking-[-0.04em] text-[#111111] md:text-[52px] lg:text-[58px]"
            >
              From growth strategy to execution. In one place.
            </h2>
            <p className="mx-auto mt-5 max-w-[600px] text-[16px] leading-[1.55] text-[#626262] md:text-[18px]">
              Give Jarvis your business context and growth priorities. Organize the work, coordinate specialized agents and track what happens next.
            </p>
          </div>
        </Reveal>

        {/* Interactive Walkthrough Layout */}
        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* Step selector: horizontal scroll pills on mobile, vertical editorial list on desktop */}
          <div
            role="tablist"
            aria-label="Colift workspace walkthrough steps"
            onKeyDown={handleKeyDown}
            className="no-scrollbar flex flex-row gap-2 overflow-x-auto pb-1 lg:col-span-4 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0"
          >
            {WALKTHROUGH_STEPS.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`walkthrough-tab-${item.id}`}
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectStep(idx)}
                  className={`colift-tab-underline relative shrink-0 rounded-[10px] border px-4 py-3 text-left transition-colors lg:w-full lg:rounded-none lg:border-0 lg:border-l-2 lg:px-6 lg:py-5 ${
                    selected
                      ? "border-[#111111] bg-[#F5F5F3] text-[#111111] lg:border-l-[#111111] lg:bg-transparent"
                      : "border-[#E5E5E5] bg-white text-[#626262] hover:text-[#111111] lg:border-l-[#E5E5E5] lg:bg-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono-label text-[11px] uppercase tracking-[0.06em] opacity-75">
                      {item.number}
                    </span>
                    <span className="text-[15px] font-medium tracking-[-0.02em] lg:text-[20px]">
                      {item.label}
                    </span>
                  </div>
                  <p
                    className={`mt-2 hidden text-[14.5px] leading-[1.5] text-[#626262] lg:block ${
                      selected ? "opacity-100" : "hidden"
                    }`}
                  >
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Mobile description for selected step */}
          <p className="text-[15px] leading-[1.55] text-[#626262] lg:hidden">
            <strong className="font-medium text-[#111111]">{step.title}:</strong>{" "}
            {step.description}
          </p>

          {/* Cinematic Stage displaying real HTML/CSS demo state */}
          <div
            role="tabpanel"
            aria-labelledby={`walkthrough-tab-${step.id}`}
            className="lg:col-span-8"
          >
            <ProductStage
              backdrop={
                activeIndex === 0
                  ? "mist"
                  : activeIndex === 1
                  ? "sand"
                  : activeIndex === 2
                  ? "stone"
                  : "earth"
              }
              formation={step.formation}
              innerClassName="px-3.5 py-5 sm:px-6 sm:py-8 md:px-8 md:py-10"
            >
              <BrowserFrame
                title={`Colift — ${step.number} ${step.label}`}
                badge="Illustrative demo"
                rightSlot={
                  <span className="font-mono-label rounded bg-[#111111] px-2 py-0.5 text-[10px] uppercase tracking-[0.06em] text-white">
                    {step.statusTag}
                  </span>
                }
              >
                <div className="min-h-[370px] p-4 sm:min-h-[400px] sm:p-6">
                  {/* Jarvis context bar at top */}
                  <div className="flex items-start gap-3 rounded-[10px] border border-[#E5E5E5] bg-[#FAFAFA] p-3.5">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#111111] text-white">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-[#626262]">
                        Jarvis summary
                      </div>
                      <p className="mt-0.5 text-[13px] leading-[1.5] text-[#111111]">
                        {step.jarvisSummary}
                      </p>
                    </div>
                  </div>

                  {/* Dynamic Step Content */}
                  <div className="mt-5 transition-opacity duration-300">
                    {activeIndex === 0 && (
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {[
                          {
                            label: "Target Audience",
                            value: "Operations & growth leads at B2B teams (15–250 people)",
                            tag: "Memory · ICP",
                            bg: "#F4F2FE",
                            text: "#473699",
                          },
                          {
                            label: "Core Offer",
                            value: "Unified agentic growth workspace with human-in-the-loop review",
                            tag: "Memory · Offer",
                            bg: "#EEF5FF",
                            text: "#1C4C8C",
                          },
                          {
                            label: "Brand Voice",
                            value: "Clear, evidence-first, restrained editorial tone — zero hype",
                            tag: "Memory · Voice",
                            bg: "#EDF9F3",
                            text: "#185E41",
                          },
                          {
                            label: "Quarterly Priority",
                            value: "Increase qualified demo requests across search and landing pages",
                            tag: "Memory · Goal",
                            bg: "#FEF6EB",
                            text: "#854B0A",
                          },
                        ].map((card) => (
                          <div
                            key={card.label}
                            className="rounded-[10px] border border-[#E5E5E5] bg-white p-3.5"
                          >
                            <span
                              className="inline-block rounded px-2 py-0.5 text-[10.5px] font-medium"
                              style={{ backgroundColor: card.bg, color: card.text }}
                            >
                              {card.tag}
                            </span>
                            <div className="mt-2 text-[13.5px] font-medium text-[#111111]">
                              {card.label}
                            </div>
                            <p className="mt-1 text-[12.5px] leading-[1.45] text-[#626262]">
                              {card.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeIndex === 1 && (
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between text-[11px] text-[#626262]">
                          <span className="font-mono-label uppercase tracking-[0.06em]">
                            Proposed Experimental Board & Task Priorities
                          </span>
                          <span className="font-mono-label uppercase">Impact / Effort</span>
                        </div>
                        {[
                          {
                            code: "EXP-14",
                            title: "Add interactive workspace stage above /demo form",
                            channel: "Landing Page",
                            score: "High / Low",
                            bg: "#FEF6EB",
                            text: "#854B0A",
                          },
                          {
                            code: "TSK-21",
                            title: "Publish buyer evaluation guide for operations leads",
                            channel: "Content",
                            score: "High / Med",
                            bg: "#F4F2FE",
                            text: "#473699",
                          },
                          {
                            code: "TSK-22",
                            title: "Create structured FAQ & citation spec for AI search",
                            channel: "SEO & GEO",
                            score: "High / Low",
                            bg: "#EDF9F3",
                            text: "#185E41",
                          },
                          {
                            code: "TSK-23",
                            title: "Draft 2 aligned paid search ad copy variations",
                            channel: "Performance",
                            score: "Med / Low",
                            bg: "#EEF5FF",
                            text: "#1C4C8C",
                          },
                        ].map((row) => (
                          <div
                            key={row.code}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[#E5E5E5] bg-white px-3.5 py-2.5"
                          >
                            <div className="flex min-w-0 items-center gap-2.5">
                              <span className="font-mono-label text-[11px] text-[#626262]">
                                {row.code}
                              </span>
                              <span className="truncate text-[13px] font-medium text-[#111111]">
                                {row.title}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span
                                className="rounded px-2 py-0.5 text-[10.5px] font-medium"
                                style={{ backgroundColor: row.bg, color: row.text }}
                              >
                                {row.channel}
                              </span>
                              <span className="font-mono-label text-[11px] text-[#626262]">
                                {row.score}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeIndex === 2 && (
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {[
                          {
                            agent: "Content Agent",
                            deliverable: "Comparison guide outline & draft",
                            state: "Ready for review",
                            accent: "#A99AF4",
                            bg: "#F4F2FE",
                            text: "#473699",
                          },
                          {
                            agent: "Performance Agent",
                            deliverable: "2 search ad headline variants",
                            state: "Draft staged",
                            accent: "#85B6F9",
                            bg: "#EEF5FF",
                            text: "#1C4C8C",
                          },
                          {
                            agent: "SEO / GEO Agent",
                            deliverable: "Topic cluster brief & FAQ schema",
                            state: "Ready for review",
                            accent: "#83CEAC",
                            bg: "#EDF9F3",
                            text: "#185E41",
                          },
                          {
                            agent: "LPO Agent",
                            deliverable: "Demo page hero concept A/B spec",
                            state: "Awaiting sign-off",
                            accent: "#F2BC79",
                            bg: "#FEF6EB",
                            text: "#854B0A",
                          },
                        ].map((card) => (
                          <div
                            key={card.agent}
                            className="rounded-[10px] border border-[#E5E5E5] bg-white p-3.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className="rounded px-2 py-0.5 text-[10.5px] font-medium"
                                style={{ backgroundColor: card.bg, color: card.text }}
                              >
                                {card.agent}
                              </span>
                              <span className="inline-flex items-center gap-1 font-mono-label text-[10px] uppercase text-[#626262]">
                                <Clock className="h-3 w-3" aria-hidden="true" />
                                {card.state}
                              </span>
                            </div>
                            <div className="mt-2.5 text-[13.5px] font-medium text-[#111111]">
                              {card.deliverable}
                            </div>
                            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#F5F5F3]">
                              <div
                                className="h-full rounded-full"
                                style={{ width: "78%", backgroundColor: card.accent }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeIndex === 3 && (
                      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12">
                        <div className="rounded-[10px] border border-[#E5E5E5] bg-white p-4 sm:col-span-7">
                          <div className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#626262]">
                            Illustrative Experiment Signals
                          </div>
                          <div className="mt-3 space-y-2.5">
                            {[
                              { label: "EXP-14 · Demo page clarity", pct: 74, color: "#F2BC79" },
                              { label: "SEO · Buyer guide engagement", pct: 62, color: "#83CEAC" },
                              { label: "Content · Assisted demo visits", pct: 68, color: "#A99AF4" },
                            ].map((bar) => (
                              <div key={bar.label}>
                                <div className="flex items-center justify-between text-[12px]">
                                  <span className="font-medium text-[#111111]">{bar.label}</span>
                                  <span className="font-mono-label text-[11px] text-[#626262]">
                                    Signal logged
                                  </span>
                                </div>
                                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#F5F5F3]">
                                  <div
                                    className="h-full rounded-full"
                                    style={{ width: `${bar.pct}%`, backgroundColor: bar.color }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="rounded-[10px] border border-[#E5E5E5] bg-[#FAFAFA] p-4 sm:col-span-5">
                          <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#185E41]">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            Saved back to Memory
                          </div>
                          <p className="mt-2 text-[12.5px] leading-[1.5] text-[#454545]">
                            Proof-oriented walkthrough framing outperformed generic feature bullets during review. Applied to next sprint’s SEO and paid copy briefs.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </BrowserFrame>
            </ProductStage>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-[12.5px] text-[#626262]">
                <span>
                  Step {step.number} of 04 ·{" "}
                  {userInteracted ? "Manual control" : "Auto-advancing preview"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => openDemo("Product walkthrough CTA")}
                className="inline-flex h-10 items-center gap-1.5 rounded-[8px] bg-[#111111] px-4 text-[13.5px] font-medium text-white transition-colors hover:bg-[#262626]"
              >
                <span>See Colift in action</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
