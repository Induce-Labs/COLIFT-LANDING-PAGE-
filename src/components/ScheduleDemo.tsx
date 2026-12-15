"use client";

import React, { useState } from "react";
import { BookOpen, Calendar, Check, PenTool, Plus } from "lucide-react";
import { SCHEDULE_TASKS, ScheduleTask } from "@/data/content";
import { ProductStage } from "./ProductStage";
import { BrowserFrame } from "./BrowserFrame";
import { Reveal } from "./Reveal";

const DAYS: ScheduleTask["day"][] = ["Mon", "Tue", "Wed", "Thu", "Fri"];

const PROPOSED_TASK: ScheduleTask = {
  id: "sch-6",
  day: "Wed",
  time: "16:00",
  title: "Review new landing page headline draft",
  channel: "Landing Page",
  state: "Review",
  accent: "#F2BC79",
  surface: "#FEF6EB",
  text: "#854B0A",
};

export function ScheduleDemo() {
  const [tasks, setTasks] = useState<ScheduleTask[]>(SCHEDULE_TASKS);
  const [completedIds, setCompletedIds] = useState<string[]>(["sch-1"]);
  const [addedProposed, setAddedProposed] = useState(false);

  const toggleDone = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addToCalendar = () => {
    if (addedProposed) return;
    setTasks((prev) => [...prev, PROPOSED_TASK]);
    setAddedProposed(true);
  };

  return (
    <section
      id="schedule"
      aria-labelledby="schedule-heading"
      className="border-t border-[#E5E5E5] bg-[#F5F5F3] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-12 lg:px-[60px]">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h3
                id="schedule-heading"
                className="text-[28px] font-medium leading-[1.1] tracking-[-0.035em] text-[#111111] md:text-[40px]"
              >
                Schedule, Sketch Board &amp; Memory in sync.
              </h3>
              <p className="mt-3 max-w-[580px] text-[16px] leading-[1.55] text-[#626262]">
                Coordinate drafts, campaign reviews, SEO briefs and experiment checkpoints on one weekly calendar—connected to shared Memory and creative concepts.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={80} className="mt-10">
          <ProductStage backdrop="sand" formation="wave" innerClassName="max-w-[1120px]">
            <BrowserFrame
              title="Colift — Weekly Schedule & Workspace"
              badge="Illustrative schedule"
              rightSlot={
                <button
                  type="button"
                  onClick={addToCalendar}
                  disabled={addedProposed}
                  className="inline-flex items-center gap-1 rounded-[6px] bg-[#111111] px-2.5 py-1 text-[11px] font-medium text-white transition-colors hover:bg-[#2A2A2A] disabled:bg-[#EDF9F3] disabled:text-[#185E41]"
                >
                  {addedProposed ? (
                    <>
                      <Check className="h-3 w-3" aria-hidden="true" />
                      <span>Added to Wed</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3 w-3" aria-hidden="true" />
                      <span>Schedule proposed task</span>
                    </>
                  )}
                </button>
              }
            >
              <div className="grid grid-cols-1 divide-y divide-[#E5E5E5] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                {/* Weekly Calendar Grid */}
                <div className="p-4 sm:p-6 lg:col-span-8">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 text-[14px] font-medium text-[#111111]">
                      <Calendar className="h-4 w-4 text-[#626262]" aria-hidden="true" />
                      <span>Weekly channel cadence</span>
                    </div>
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#626262]">
                      Color-coded by channel
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-5">
                    {DAYS.map((day) => {
                      const dayTasks = tasks.filter((t) => t.day === day);
                      return (
                        <div
                          key={day}
                          className="rounded-[10px] border border-[#E5E5E5] bg-[#FAFAFA] p-2.5"
                        >
                          <div className="mb-2 flex items-center justify-between border-b border-[#E5E5E5] pb-1.5">
                            <span className="font-mono-label text-[11px] font-medium uppercase text-[#111111]">
                              {day}
                            </span>
                            <span className="font-mono-label text-[10px] text-[#757575]">
                              {dayTasks.length}
                            </span>
                          </div>
                          <div className="space-y-2">
                            {dayTasks.map((t) => (
                              <div
                                key={t.id}
                                className="rounded-[8px] border border-transparent p-2 text-[11.5px] transition-all duration-300"
                                style={{
                                  backgroundColor: t.surface,
                                  borderColor: `${t.accent}66`,
                                }}
                              >
                                <div
                                  className="font-mono-label text-[9.5px] uppercase"
                                  style={{ color: t.text }}
                                >
                                  {t.time} · {t.channel}
                                </div>
                                <div className="mt-1 font-medium leading-[1.3] text-[#111111]">
                                  {t.title}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Interactive To-Do Checklist */}
                  <div className="mt-5 border-t border-[#E5E5E5] pt-4">
                    <div className="mb-2.5 font-mono-label text-[10px] uppercase tracking-[0.08em] text-[#626262]">
                      Team review queue (interactive checklist)
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {tasks.slice(0, 4).map((t) => {
                        const done = completedIds.includes(t.id);
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => toggleDone(t.id)}
                            aria-pressed={done}
                            className="flex items-center gap-2.5 rounded-[8px] border border-[#E5E5E5] bg-white px-3 py-2 text-left text-[12.5px] transition-colors hover:border-[#C4C5C7]"
                          >
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                done
                                  ? "border-[#111111] bg-[#111111] text-white"
                                  : "border-[#C4C5C7] bg-white"
                              }`}
                              aria-hidden="true"
                            >
                              {done && <Check className="h-3 w-3" />}
                            </span>
                            <span
                              className={`truncate ${
                                done ? "text-[#757575] line-through" : "font-medium text-[#111111]"
                              }`}
                            >
                              {t.title}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right column: Sketch Board + Memory previews */}
                <div className="flex flex-col divide-y divide-[#E5E5E5] bg-[#FAFAFA] lg:col-span-4">
                  {/* Sketch Board Preview */}
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#111111]">
                        <PenTool className="h-3.5 w-3.5 text-[#626262]" aria-hidden="true" />
                        <span>Sketch Board</span>
                      </div>
                      <span className="font-mono-label text-[10px] uppercase text-[#626262]">
                        Concept canvas
                      </span>
                    </div>
                    <div className="mt-3 rounded-[10px] border border-dashed border-[#C4C5C7] bg-white p-3.5">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="rounded-[7px] bg-[#F4F2FE] p-2.5">
                          <div className="font-mono-label text-[9px] uppercase text-[#473699]">
                            Hook A
                          </div>
                          <div className="mt-1 text-[11.5px] font-medium text-[#111111]">
                            One workspace from brief to test
                          </div>
                        </div>
                        <div className="rounded-[7px] bg-[#FEF6EB] p-2.5">
                          <div className="font-mono-label text-[9px] uppercase text-[#854B0A]">
                            Visual note
                          </div>
                          <div className="mt-1 text-[11.5px] font-medium text-[#111111]">
                            Show roadmap tracks + review badge
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Memory Preview */}
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#111111]">
                        <BookOpen className="h-3.5 w-3.5 text-[#626262]" aria-hidden="true" />
                        <span>Memory</span>
                      </div>
                      <span className="font-mono-label text-[10px] uppercase text-[#185E41]">
                        Shared source
                      </span>
                    </div>
                    <ul className="mt-3 space-y-2 text-[12px] text-[#454545]">
                      <li className="rounded-[8px] border border-[#E5E5E5] bg-white px-3 py-2">
                        <span className="font-medium text-[#111111]">Positioning:</span>{" "}
                        Agentic growth operating system
                      </li>
                      <li className="rounded-[8px] border border-[#E5E5E5] bg-white px-3 py-2">
                        <span className="font-medium text-[#111111]">Guardrails:</span>{" "}
                        Human approval required; zero unverified claims
                      </li>
                    </ul>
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
