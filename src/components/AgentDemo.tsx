"use client";

import React, { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { AgentConfig, SPECIALIZED_AGENTS } from "@/data/content";
import { Eyebrow } from "./Eyebrow";
import { ProductStage } from "./ProductStage";
import { BrowserFrame } from "./BrowserFrame";
import { Reveal } from "./Reveal";

function ContentCanvas({ step }: { step: number }) {
  return (
    <div className="space-y-3 p-4 sm:p-5">
      {/* Stage 0: Brief */}
      <div
        className={`rounded-[10px] border p-3 transition-all duration-300 ${
          step === 0
            ? "border-[#A99AF4] bg-[#F4F2FE]/55"
            : "border-[#E5E5E5] bg-[#FAFAFA]"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#473699]">
            01 · Brief from Memory
          </span>
          <span className="text-[11px] text-[#626262]">Audience: Ops Leads</span>
        </div>
        <p className="mt-1 text-[12.5px] font-medium text-[#111111]">
          Goal: Explain how connected growth workflows reduce manual channel handoffs.
        </p>
      </div>

      {/* Stage 1 & 2: Ideas -> Draft */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div
          className={`rounded-[10px] border p-3 transition-all duration-300 ${
            step >= 1 ? "opacity-100 translate-y-0" : "opacity-35 translate-y-1"
          } ${step === 1 ? "border-[#A99AF4] bg-[#F4F2FE]/45" : "border-[#E5E5E5] bg-white"}`}
        >
          <div className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#626262]">
            02 · Proposed Angles
          </div>
          <ul className="mt-2 space-y-1.5 text-[12px]">
            <li className="flex items-center gap-2 font-medium text-[#111111]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A99AF4]" />
              Why shared context beats isolated prompts
            </li>
            <li className="flex items-center gap-2 text-[#626262]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4D5D7]" />
              Weekly growth review checklist
            </li>
          </ul>
        </div>

        <div
          className={`rounded-[10px] border p-3 transition-all duration-300 ${
            step >= 2 ? "opacity-100 translate-y-0" : "opacity-35 translate-y-1"
          } ${step === 2 ? "border-[#A99AF4] bg-[#F4F2FE]/45" : "border-[#E5E5E5] bg-white"}`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#626262]">
              03 · Draft
            </span>
            <span className="rounded bg-[#F4F2FE] px-1.5 py-0.5 text-[10px] font-medium text-[#473699]">
              Tone matched
            </span>
          </div>
          <p className="mt-2 text-[12px] leading-[1.45] text-[#262626]">
            “Most growth teams don’t suffer from a shortage of drafts—they suffer from disconnected briefs…”
          </p>
        </div>
      </div>

      {/* Stage 3 & 4: Review -> Calendar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 rounded-[10px] border px-3.5 py-2.5 transition-all duration-300 ${
          step >= 3 ? "opacity-100" : "opacity-35"
        } ${
          step === 4
            ? "border-[#A99AF4] bg-[#F4F2FE]"
            : step === 3
            ? "border-[#111111]/30 bg-[#FAFAFA]"
            : "border-[#E5E5E5] bg-white"
        }`}
      >
        <div className="text-[12px] font-medium text-[#111111]">
          {step >= 4
            ? "Scheduled on Editorial Calendar · Thu 10:00 (Simulated)"
            : "Staged for human editorial review"}
        </div>
        <span
          className="font-mono-label rounded px-2 py-0.5 text-[10px] uppercase tracking-[0.06em]"
          style={{
            backgroundColor: step >= 4 ? "#473699" : "#E5E5E5",
            color: step >= 4 ? "#FFFFFF" : "#111111",
          }}
        >
          {step >= 4 ? "Calendar ready" : "In review"}
        </span>
      </div>
    </div>
  );
}

function PerformanceCanvas({ step }: { step: number }) {
  const rows = [
    { name: "Search · Core Workflow", ctr: "2.9%", cpa: "$162", status: "Steady", flagged: false },
    { name: "Paid Social · Feature List", ctr: "0.8%", cpa: "$294", status: "Fatigued", flagged: true },
    { name: "Retargeting · Demo Stage", ctr: "2.1%", cpa: "$178", status: "Steady", flagged: false },
  ];

  return (
    <div className="space-y-3 p-4 sm:p-5">
      <div className="overflow-hidden rounded-[10px] border border-[#E5E5E5]">
        <div className="grid grid-cols-12 border-b border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 font-mono-label text-[9.5px] uppercase tracking-[0.06em] text-[#626262]">
          <span className="col-span-6">Campaign (Illustrative)</span>
          <span className="col-span-2 text-right">CTR</span>
          <span className="col-span-2 text-right">CPA</span>
          <span className="col-span-2 text-right">State</span>
        </div>
        <div className="divide-y divide-[#E5E5E5]">
          {rows.map((r) => {
            const highlight = r.flagged && step >= 1;
            return (
              <div
                key={r.name}
                className={`grid grid-cols-12 items-center px-3 py-2.5 text-[12px] transition-colors duration-300 ${
                  highlight ? "bg-[#EEF5FF]" : "bg-white"
                }`}
              >
                <span className="col-span-6 truncate font-medium text-[#111111]">
                  {r.name}
                </span>
                <span className="col-span-2 text-right font-mono-label text-[#454545]">
                  {r.ctr}
                </span>
                <span className="col-span-2 text-right font-mono-label text-[#454545]">
                  {r.cpa}
                </span>
                <span className="col-span-2 text-right">
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                      highlight
                        ? "bg-[#85B6F9]/35 text-[#1C4C8C]"
                        : "bg-[#F5F5F3] text-[#626262]"
                    }`}
                  >
                    {r.status}
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Proposed variant + review */}
      <div
        className={`rounded-[10px] border p-3.5 transition-all duration-300 ${
          step >= 2 ? "opacity-100 translate-y-0" : "opacity-35 translate-y-1"
        } ${step >= 2 ? "border-[#85B6F9] bg-[#EEF5FF]/55" : "border-[#E5E5E5] bg-white"}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#1C4C8C]">
            Proposed Creative Variant · Draft
          </span>
          <span
            className="font-mono-label rounded px-2 py-0.5 text-[10px] uppercase tracking-[0.06em]"
            style={{
              backgroundColor: step >= 3 ? "#1C4C8C" : "#FFFFFF",
              color: step >= 3 ? "#FFFFFF" : "#1C4C8C",
            }}
          >
            {step >= 3 ? "Queued for team review" : "Generated"}
          </span>
        </div>
        <p className="mt-1.5 text-[12.5px] font-medium text-[#111111]">
          “Replace generic feature list with outcome-led hook matching the /demo headline.”
        </p>
        <p className="mt-1 text-[11.5px] text-[#626262]">
          Simulated recommendation — no live ad account changes are triggered automatically.
        </p>
      </div>
    </div>
  );
}

function SeoCanvas({ step }: { step: number }) {
  return (
    <div className="space-y-3 p-4 sm:p-5">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div
          className={`rounded-[10px] border p-3 transition-colors duration-300 ${
            step === 0 ? "border-[#83CEAC] bg-[#EDF9F3]/60" : "border-[#E5E5E5] bg-white"
          }`}
        >
          <div className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#185E41]">
            01 · Keyword Clusters
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["growth operating system", "marketing experiment tracker", "agentic marketing workflow"].map(
              (kw) => (
                <span
                  key={kw}
                  className="rounded-full bg-[#EDF9F3] px-2.5 py-1 text-[11px] font-medium text-[#185E41]"
                >
                  {kw}
                </span>
              )
            )}
          </div>
        </div>

        <div
          className={`rounded-[10px] border p-3 transition-all duration-300 ${
            step >= 1 ? "opacity-100" : "opacity-35"
          } ${step === 1 ? "border-[#83CEAC] bg-[#EDF9F3]/60" : "border-[#E5E5E5] bg-white"}`}
        >
          <div className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#626262]">
            02 · Page Opportunity
          </div>
          <div className="mt-1.5 text-[13px] font-medium text-[#111111]">
            /playbooks/growth-experimentation-system
          </div>
          <p className="mt-1 text-[11.5px] text-[#626262]">
            Gap: High buyer intent cluster has no dedicated comparison or structured spec page.
          </p>
        </div>
      </div>

      <div
        className={`rounded-[10px] border p-3.5 transition-all duration-300 ${
          step >= 2 ? "opacity-100" : "opacity-35"
        } ${step >= 2 ? "border-[#83CEAC] bg-[#EDF9F3]/50" : "border-[#E5E5E5] bg-white"}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#185E41]">
            03 · Content Brief → 04 · Workspace Task
          </span>
          <span
            className="font-mono-label rounded px-2 py-0.5 text-[10px] uppercase tracking-[0.06em]"
            style={{
              backgroundColor: step >= 3 ? "#185E41" : "#FFFFFF",
              color: step >= 3 ? "#FFFFFF" : "#185E41",
            }}
          >
            {step >= 3 ? "Task assigned (Draft)" : "Brief structured"}
          </span>
        </div>
        <p className="mt-1.5 text-[12.5px] text-[#111111]">
          Outline includes problem framing, workflow diagram, FAQ schema and internal links to Experimental Board.
        </p>
      </div>
    </div>
  );
}

function GeoCanvas({ step }: { step: number }) {
  return (
    <div className="space-y-3 p-4 sm:p-5">
      <div
        className={`rounded-[10px] border p-3 transition-colors duration-300 ${
          step === 0 ? "border-[#ECA5C4] bg-[#FDF1F6]/65" : "border-[#E5E5E5] bg-[#FAFAFA]"
        }`}
      >
        <div className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#892C54]">
          01 · Example Buyer Prompt
        </div>
        <p className="mt-1 text-[13px] font-medium text-[#111111]">
          “What tools combine AI marketing workflows, SEO/GEO and growth experiments in one workspace?”
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div
          className={`rounded-[10px] border p-3 transition-all duration-300 ${
            step >= 1 ? "opacity-100" : "opacity-35"
          } ${step === 1 ? "border-[#ECA5C4] bg-[#FDF1F6]/50" : "border-[#E5E5E5] bg-white"}`}
        >
          <div className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#626262]">
            02 · Cited Sources (Illustrative)
          </div>
          <ul className="mt-2 space-y-1 text-[12px] text-[#454545]">
            <li>• Category comparison directories</li>
            <li>• Public documentation & FAQ specs</li>
            <li>• Independent workflow guides</li>
          </ul>
        </div>

        <div
          className={`rounded-[10px] border p-3 transition-all duration-300 ${
            step >= 2 ? "opacity-100" : "opacity-35"
          } ${step === 2 ? "border-[#ECA5C4] bg-[#FDF1F6]/50" : "border-[#E5E5E5] bg-white"}`}
        >
          <div className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#892C54]">
            03 · Visibility Gap
          </div>
          <p className="mt-1.5 text-[12px] leading-[1.45] text-[#262626]">
            Brand scope and workflow boundaries are unclear in concise summary format for answer engines.
          </p>
        </div>
      </div>

      <div
        className={`flex flex-wrap items-center justify-between gap-2 rounded-[10px] border px-3.5 py-2.5 transition-all duration-300 ${
          step >= 3
            ? "border-[#ECA5C4] bg-[#FDF1F6] opacity-100"
            : "border-[#E5E5E5] bg-white opacity-35"
        }`}
      >
        <span className="text-[12.5px] font-medium text-[#111111]">
          04 · Suggested Action: Add clear capability definitions & structured FAQ block
        </span>
        <span className="font-mono-label rounded bg-[#892C54] px-2 py-0.5 text-[10px] uppercase text-white">
          Queued for review
        </span>
      </div>
    </div>
  );
}

function LpoCanvas({ step }: { step: number }) {
  return (
    <div className="space-y-3 p-4 sm:p-5">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div className="rounded-[10px] border border-[#E5E5E5] bg-[#FAFAFA] p-3">
          <div className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#626262]">
            Control · Variant A
          </div>
          <div className="mt-2.5 space-y-1.5">
            <div className="h-2.5 w-3/4 rounded bg-[#D4D5D7]" />
            <div className="h-2 w-1/2 rounded bg-[#E5E5E5]" />
            <div className="mt-3 inline-block rounded bg-[#626262] px-2.5 py-1 text-[10.5px] font-medium text-white">
              Submit inquiry
            </div>
          </div>
        </div>

        <div
          className={`rounded-[10px] border p-3 transition-all duration-300 ${
            step >= 1
              ? "border-[#F2BC79] bg-[#FEF6EB]/65"
              : "border-[#E5E5E5] bg-white"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#854B0A]">
              Proposed · Variant B
            </span>
            <span className="rounded bg-[#FEF6EB] px-1.5 py-0.5 text-[9.5px] font-medium text-[#854B0A]">
              Draft concept
            </span>
          </div>
          <div className="mt-2.5 space-y-1.5">
            <div className="h-2.5 w-4/5 rounded bg-[#111111]" />
            <div className="h-2 w-3/5 rounded bg-[#D4D5D7]" />
            <div className="mt-3 inline-block rounded bg-[#111111] px-2.5 py-1 text-[10.5px] font-medium text-white">
              Get a demo ↗
            </div>
          </div>
        </div>
      </div>

      <div
        className={`rounded-[10px] border p-3.5 transition-all duration-300 ${
          step >= 2 ? "opacity-100" : "opacity-40"
        } ${step >= 2 ? "border-[#F2BC79] bg-[#FEF6EB]/45" : "border-[#E5E5E5] bg-white"}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#854B0A]">
            {step >= 3 ? "04 · Example Analysis Note" : "02–03 · Hypothesis & Plan"}
          </span>
          <span className="font-mono-label text-[10px] uppercase text-[#626262]">
            {step >= 3 ? "Illustrative read" : "Staged on Board"}
          </span>
        </div>
        <p className="mt-1.5 text-[12.5px] leading-[1.45] text-[#111111]">
          {step >= 3
            ? "Illustrative evaluation: Track form starts vs. completed demo requests across 14-day review window before choosing what ships."
            : "Hypothesis: Pairing the hero CTA with a live product preview clarifies scope earlier and improves demo-form intent."}
        </p>
      </div>
    </div>
  );
}

function AgentRow({ agent, index }: { agent: AgentConfig; index: number }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(agent.steps.length - 1);
  const [hasPlayed, setHasPlayed] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const playSequence = () => {
    clearTimers();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setStep(agent.steps.length - 1);
      return;
    }
    setStep(0);
    agent.steps.forEach((_, idx) => {
      if (idx === 0) return;
      const id = window.setTimeout(() => setStep(idx), idx * 950);
      timersRef.current.push(id);
    });
  };

  useEffect(() => {
    const node = rowRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasPlayed) {
          setHasPlayed(true);
          playSequence();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(node);
    return () => {
      io.disconnect();
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasPlayed]);

  const isReversed = index % 2 === 1;

  return (
    <div
      id={agent.anchorId}
      ref={rowRef}
      className="grid scroll-mt-24 grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
    >
      {/* Editorial text column */}
      <div
        className={`lg:col-span-5 ${isReversed ? "lg:order-2" : "lg:order-1"}`}
      >
        <div className="flex items-center gap-3">
          <span
            className="font-mono-label inline-flex h-7 items-center rounded-full px-2.5 text-[11px] font-medium uppercase tracking-[0.06em]"
            style={{ backgroundColor: agent.surface, color: agent.text }}
          >
            {agent.number} · {agent.name}
          </span>
        </div>

        <h3 className="mt-4 text-[28px] font-medium leading-[1.12] tracking-[-0.035em] text-[#111111] md:text-[36px]">
          {agent.headline}
        </h3>

        <p className="mt-4 text-[16px] leading-[1.6] text-[#626262]">
          {agent.copy}
        </p>

        {/* Interactive step controls + replay */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {agent.steps.map((label, sIdx) => {
            const active = sIdx === step;
            return (
              <button
                key={label}
                type="button"
                onClick={() => {
                  clearTimers();
                  setStep(sIdx);
                }}
                aria-pressed={active}
                className="rounded-full border px-3 py-1 text-[12px] font-medium transition-colors"
                style={{
                  borderColor: active ? agent.accent : "#E5E5E5",
                  backgroundColor: active ? agent.surface : "#FFFFFF",
                  color: active ? agent.text : "#626262",
                }}
              >
                {label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={playSequence}
            className="inline-flex items-center gap-1 rounded-full border border-[#E5E5E5] bg-white px-2.5 py-1 text-[12px] font-medium text-[#111111] transition-colors hover:bg-[#F5F5F3]"
            aria-label={`Replay ${agent.name} workflow simulation`}
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Replay</span>
          </button>
        </div>
      </div>

      {/* Cinematic Product Stage */}
      <div
        className={`lg:col-span-7 ${isReversed ? "lg:order-1" : "lg:order-2"}`}
      >
        <ProductStage
          backdrop={agent.backdropVariant}
          formation={index % 2 === 0 ? "wave" : "flow"}
          innerClassName="px-3.5 py-5 sm:px-6 sm:py-7 md:px-8 md:py-9"
        >
          <BrowserFrame
            title={`Colift · ${agent.name} Agent`}
            badge="Simulated workflow"
          >
            {agent.id === "content" && <ContentCanvas step={step} />}
            {agent.id === "performance" && <PerformanceCanvas step={step} />}
            {agent.id === "seo" && <SeoCanvas step={step} />}
            {agent.id === "geo" && <GeoCanvas step={step} />}
            {agent.id === "lpo" && <LpoCanvas step={step} />}
          </BrowserFrame>
        </ProductStage>
      </div>
    </div>
  );
}

export function AgentDemo() {
  return (
    <section
      id="agents"
      aria-labelledby="agents-heading"
      className="bg-white py-20 md:py-28 lg:py-[140px]"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-12 lg:px-[60px]">
        <Reveal>
          <div className="max-w-[720px]">
            <Eyebrow>The agents</Eyebrow>
            <h2
              id="agents-heading"
              className="mt-4 text-[34px] font-medium leading-[1.06] tracking-[-0.04em] text-[#111111] md:text-[52px] lg:text-[58px]"
            >
              Different growth channels. One coordinated system.
            </h2>
            <p className="mt-5 max-w-[580px] text-[16px] leading-[1.55] text-[#626262] md:text-[18px]">
              Specialized agents work from a shared business context, so your growth activities can support the same objectives.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 space-y-20 md:mt-20 md:space-y-28">
          {SPECIALIZED_AGENTS.map((agent, idx) => (
            <Reveal key={agent.id}>
              <AgentRow agent={agent} index={idx} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
