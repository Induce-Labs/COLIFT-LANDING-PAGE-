"use client";

import React, { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { EXPERIMENT_ITEMS, ExperimentItem } from "@/data/content";
import { Eyebrow } from "./Eyebrow";
import { ProductStage } from "./ProductStage";
import { BrowserFrame } from "./BrowserFrame";
import { Reveal } from "./Reveal";

const STAGES: ExperimentItem["stage"][] = [
  "Planned",
  "In progress",
  "Review",
  "Learned",
];

const STAGE_STYLES: Record<
  ExperimentItem["stage"],
  { bg: string; text: string; dot: string }
> = {
  Planned: { bg: "#F2F4F8", text: "#3A495E", dot: "#8F9BB0" },
  "In progress": { bg: "#EEF5FF", text: "#1C4C8C", dot: "#85B6F9" },
  Review: { bg: "#FEF6EB", text: "#854B0A", dot: "#F2BC79" },
  Learned: { bg: "#EDF9F3", text: "#185E41", dot: "#83CEAC" },
};

export function ExperimentDemo() {
  const [items, setItems] = useState<ExperimentItem[]>(EXPERIMENT_ITEMS);
  const [selectedId, setSelectedId] = useState<string>(EXPERIMENT_ITEMS[0].id);
  const [addedSample, setAddedSample] = useState(false);

  const selected = items.find((i) => i.id === selectedId) || items[0];

  const advanceStage = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const idx = STAGES.indexOf(item.stage);
        const nextStage = STAGES[(idx + 1) % STAGES.length];
        return { ...item, stage: nextStage };
      })
    );
  };

  const addHypothesis = () => {
    if (addedSample) {
      setSelectedId("exp-18");
      return;
    }
    const newItem: ExperimentItem = {
      id: "exp-18",
      code: "EXP-18",
      title: "Interactive comparison table on pricing page",
      channel: "Content",
      stage: "Planned",
      impact: "High",
      effort: "Low",
      startCol: 5,
      spanCols: 4,
      accent: "#A99AF4",
      surface: "#F4F2FE",
      text: "#473699",
      hypothesis:
        "Clarifying workflow boundaries directly beside plan options reduces pre-demo qualification friction.",
      linkedTasks: ["Draft table rows from Memory", "Stage layout review in LPO"],
      learningNote:
        "Simulated new hypothesis created on the board — advance its stage to inspect review and learning states.",
    };
    setItems((prev) => [...prev, newItem]);
    setSelectedId(newItem.id);
    setAddedSample(true);
  };

  return (
    <section
      id="experimental-board"
      aria-labelledby="board-heading"
      className="bg-white py-20 md:py-28 lg:py-[136px]"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-12 lg:px-[60px]">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <Eyebrow>Experimental Board &amp; Schedule</Eyebrow>
              <h2
                id="board-heading"
                className="mt-4 text-[34px] font-medium leading-[1.06] tracking-[-0.04em] text-[#111111] md:text-[52px] lg:text-[58px]"
              >
                Growth is a process. Make it repeatable.
              </h2>
            </div>
            <p className="max-w-[440px] text-[16px] leading-[1.55] text-[#626262]">
              Prioritize hypotheses by impact and effort, link channel tasks to every test, and keep a shared record of what each experiment taught your team.
            </p>
          </div>
        </Reveal>

        {/* Substantial Cinematic Stage 1: Experimental Board */}
        <Reveal delayMs={80} className="mt-12 md:mt-14">
          <ProductStage backdrop="poster" formation="grid" innerClassName="max-w-[1120px]">
            <BrowserFrame
              title="Colift — Experimental Board"
              badge="Illustrative roadmap"
              rightSlot={
                <button
                  type="button"
                  onClick={addHypothesis}
                  className="inline-flex items-center gap-1 rounded-[6px] bg-[#111111] px-2.5 py-1 text-[11px] font-medium text-white transition-colors hover:bg-[#2A2A2A]"
                >
                  <Plus className="h-3 w-3" aria-hidden="true" />
                  <span>{addedSample ? "Inspect EXP-18" : "New hypothesis"}</span>
                </button>
              }
            >
              <div className="grid grid-cols-1 divide-y divide-[#E5E5E5] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                {/* Timeline Roadmap Tracks */}
                <div className="p-4 sm:p-6 lg:col-span-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-[#626262]">
                        Experiment Roadmap · Q2 Sprint
                      </div>
                      <div className="mt-0.5 text-[15px] font-medium text-[#111111]">
                        Select any row to inspect linked tasks &amp; learning notes
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono-label text-[10px] uppercase text-[#626262]">
                      <span>Planned</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      <span>In progress</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      <span>Review</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      <span>Learned</span>
                    </div>
                  </div>

                  {/* Timeline header grid */}
                  <div className="mt-5 hidden grid-cols-10 border-b border-[#E5E5E5] pb-2 font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#757575] sm:grid">
                    <span className="col-span-2">Week 1</span>
                    <span className="col-span-2">Week 2</span>
                    <span className="col-span-2">Week 3</span>
                    <span className="col-span-2">Week 4</span>
                    <span className="col-span-2">Week 5</span>
                  </div>

                  {/* Staggered Roadmap Rows */}
                  <div className="mt-3 space-y-2.5">
                    {items.map((item) => {
                      const isSelected = item.id === selected.id;
                      const st = STAGE_STYLES[item.stage];
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedId(item.id)}
                          aria-pressed={isSelected}
                          className={`group block w-full rounded-[10px] border p-3 text-left transition-all ${
                            isSelected
                              ? "border-[#111111] bg-[#FAFAFA] shadow-[0_4px_14px_-4px_rgba(17,17,17,0.08)]"
                              : "border-[#E5E5E5] bg-white hover:border-[#C4C5C7]"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-2">
                              <span
                                className="h-2.5 w-2.5 shrink-0 rounded-full"
                                style={{ backgroundColor: item.accent }}
                                aria-hidden="true"
                              />
                              <span className="font-mono-label text-[11px] text-[#626262]">
                                {item.code}
                              </span>
                              <span className="truncate text-[13px] font-medium text-[#111111]">
                                {item.title}
                              </span>
                            </div>

                            <div className="flex shrink-0 items-center gap-1.5">
                              <span
                                className="rounded px-2 py-0.5 text-[10.5px] font-medium"
                                style={{
                                  backgroundColor: item.surface,
                                  color: item.text,
                                }}
                              >
                                {item.channel}
                              </span>
                              <span
                                className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono-label text-[10px] uppercase tracking-[0.04em]"
                                style={{ backgroundColor: st.bg, color: st.text }}
                              >
                                <span
                                  className="h-1.5 w-1.5 rounded-full"
                                  style={{ backgroundColor: st.dot }}
                                  aria-hidden="true"
                                />
                                {item.stage}
                              </span>
                            </div>
                          </div>

                          {/* Staggered Timeline Track Bar (Desktop) */}
                          <div className="mt-2.5 hidden h-2 w-full grid-cols-10 rounded-full bg-[#F5F5F3] sm:grid">
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{
                                gridColumnStart: item.startCol + 1,
                                gridColumnEnd: `span ${item.spanCols}`,
                                backgroundColor: item.accent,
                                opacity: isSelected ? 1 : 0.65,
                              }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right-hand Insight & Learning Panel */}
                <div className="flex flex-col justify-between bg-[#FAFAFA] p-5 lg:col-span-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-[#626262]">
                        Experiment Detail · {selected.code}
                      </span>
                      <span
                        className="rounded px-2 py-0.5 text-[10.5px] font-medium"
                        style={{
                          backgroundColor: selected.surface,
                          color: selected.text,
                        }}
                      >
                        {selected.channel}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-[16px] font-medium leading-[1.3] tracking-[-0.02em] text-[#111111]">
                      {selected.title}
                    </h3>

                    <div className="mt-3.5 grid grid-cols-2 gap-2">
                      <div className="rounded-[8px] border border-[#E5E5E5] bg-white p-2.5">
                        <div className="font-mono-label text-[9.5px] uppercase text-[#626262]">
                          Impact
                        </div>
                        <div className="mt-0.5 text-[13px] font-medium text-[#111111]">
                          {selected.impact}
                        </div>
                      </div>
                      <div className="rounded-[8px] border border-[#E5E5E5] bg-white p-2.5">
                        <div className="font-mono-label text-[9.5px] uppercase text-[#626262]">
                          Effort
                        </div>
                        <div className="mt-0.5 text-[13px] font-medium text-[#111111]">
                          {selected.effort}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#626262]">
                        Hypothesis
                      </div>
                      <p className="mt-1 text-[13px] leading-[1.5] text-[#262626]">
                        {selected.hypothesis}
                      </p>
                    </div>

                    <div className="mt-4">
                      <div className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#626262]">
                        Linked tasks
                      </div>
                      <ul className="mt-1.5 space-y-1 text-[12.5px] text-[#454545]">
                        {selected.linkedTasks.map((t) => (
                          <li key={t} className="flex items-center gap-2">
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-[#111111]"
                              aria-hidden="true"
                            />
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 rounded-[10px] border border-[#E5E5E5] bg-white p-3">
                      <div className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#626262]">
                        Learning note
                      </div>
                      <p className="mt-1 text-[12.5px] leading-[1.45] text-[#454545]">
                        {selected.learningNote}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-[#E5E5E5] pt-4">
                    <button
                      type="button"
                      onClick={() => advanceStage(selected.id)}
                      className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-[8px] border border-[#E5E5E5] bg-white px-3 text-[12.5px] font-medium text-[#111111] transition-colors hover:bg-[#F5F5F3]"
                    >
                      <span>Move stage: {selected.stage} →</span>
                    </button>
                  </div>
                </div>
              </div>
            </BrowserFrame>
          </ProductStage>
        </Reveal>
      </div>
    </section>
  );
}
