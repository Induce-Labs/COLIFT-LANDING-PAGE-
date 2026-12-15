"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Calendar,
  CheckSquare,
  FlaskConical,
  PenTool,
  Sparkles,
} from "lucide-react";
import { Eyebrow } from "./Eyebrow";
import { ProductStage } from "./ProductStage";
import { BrowserFrame } from "./BrowserFrame";
import { useDemoModal } from "./DemoContext";

const SIDEBAR_ITEMS = [
  { label: "Overview", icon: BarChart3, active: true },
  { label: "Jarvis", icon: Sparkles, active: false },
  { label: "Memory", icon: BookOpen, active: false },
  { label: "Experimental Board", icon: FlaskConical, active: false },
  { label: "Tasks", icon: CheckSquare, active: false },
  { label: "Schedule", icon: Calendar, active: false },
  { label: "Sketch Board", icon: PenTool, active: false },
];

const HERO_CHANNELS = [
  { id: "content", label: "Content", color: "#A99AF4", bg: "#F4F2FE", text: "#473699", d: "M 0 112 C 60 106, 110 92, 165 80 C 220 68, 280 54, 340 42 C 390 32, 430 26, 480 18" },
  { id: "paid", label: "Paid", color: "#85B6F9", bg: "#EEF5FF", text: "#1C4C8C", d: "M 0 124 C 65 118, 120 104, 175 96 C 235 88, 285 78, 345 64 C 400 52, 435 46, 480 38" },
  { id: "seo", label: "SEO", color: "#83CEAC", bg: "#EDF9F3", text: "#185E41", d: "M 0 132 C 70 128, 130 118, 190 106 C 250 94, 300 78, 360 66 C 410 56, 445 48, 480 42" },
  { id: "geo", label: "GEO", color: "#ECA5C4", bg: "#FDF1F6", text: "#892C54", d: "M 0 140 C 75 138, 140 132, 200 120 C 260 108, 315 96, 375 82 C 420 72, 450 66, 480 58" },
  { id: "lpo", label: "Conversion", color: "#F2BC79", bg: "#FEF6EB", text: "#854B0A", d: "M 0 120 C 55 116, 115 102, 170 92 C 230 82, 290 66, 350 52 C 405 40, 440 34, 480 28" },
];

const HERO_TASKS = [
  {
    title: "Q2 buyer comparison brief",
    channel: "Content",
    state: "In review",
    accent: "#A99AF4",
    surface: "#F4F2FE",
    text: "#473699",
  },
  {
    title: "Paid search creative variant #2",
    channel: "Paid",
    state: "Draft",
    accent: "#85B6F9",
    surface: "#EEF5FF",
    text: "#1C4C8C",
  },
  {
    title: "EXP-14: Demo hero clarity test",
    channel: "Conversion",
    state: "Planned",
    accent: "#F2BC79",
    surface: "#FEF6EB",
    text: "#854B0A",
  },
];

export function Hero() {
  const { openDemo } = useDemoModal();
  const [activeChannel, setActiveChannel] = useState<string | null>(null);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="bg-white pb-16 pt-10 md:pb-24 md:pt-14 lg:pb-28 lg:pt-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-12 lg:px-[60px]">
        {/* Editorial Hero Header — kept compact so headline & CTAs sit cleanly above the fold */}
        <div className="mx-auto max-w-[920px] text-center">
          <div className="animate-hero-1">
            <Eyebrow>The agentic growth platform</Eyebrow>
          </div>

          <h1
            id="hero-heading"
            className="animate-hero-2 mt-5 text-[44px] font-medium leading-[1.02] tracking-[-0.045em] text-[#111111] sm:text-[56px] md:text-[78px] lg:text-[92px]"
          >
            Take control of your growth.
          </h1>

          <p className="animate-hero-3 mx-auto mt-5 max-w-[650px] text-[16px] leading-[1.55] text-[#626262] md:mt-6 md:text-[18.5px]">
            Colift brings AI agents, growth experiments and execution into one workspace — so you can turn strategy into action across content, ads, search and your website.
          </p>

          <div className="animate-hero-3 mt-7 flex flex-wrap items-center justify-center gap-3 md:mt-8">
            <button
              type="button"
              onClick={() => openDemo("Hero primary CTA")}
              className="inline-flex h-11 items-center gap-1.5 rounded-[8px] bg-[#111111] px-5 text-[14.5px] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#262626]"
            >
              <span>Get a demo</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#walkthrough"
              className="inline-flex h-11 items-center gap-1.5 rounded-[8px] border border-[#E5E5E5] bg-white px-5 text-[14.5px] font-medium text-[#111111] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C4C5C7] hover:bg-[#F5F5F3]"
            >
              <span>Explore the platform</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#626262]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Wide Cinematic Product Stage */}
        <div className="animate-stage-enter mt-10 md:mt-14">
          <ProductStage backdrop="poster" formation="wave" innerClassName="max-w-[1100px]">
            <BrowserFrame
              title="Colift — Growth Workspace"
              badge="Illustrative workspace"
              rightSlot={
                <span className="hidden items-center gap-1.5 rounded-full bg-[#EDF9F3] px-2.5 py-0.5 text-[11px] font-medium text-[#185E41] md:inline-flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#185E41]" aria-hidden="true" />
                  Memory synced
                </span>
              }
            >
              {/* Desktop 3-pane workspace layout */}
              <div className="grid grid-cols-1 divide-y divide-[#E5E5E5] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                {/* Left Sidebar (Desktop) */}
                <aside
                  aria-label="Workspace navigation preview"
                  className="hidden bg-[#FAFAFA] p-3.5 lg:col-span-2 lg:flex lg:flex-col lg:justify-between"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between px-2">
                      <span className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-[#626262]">
                        Workspace
                      </span>
                    </div>
                    <ul className="space-y-0.5">
                      {SIDEBAR_ITEMS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <li
                            key={item.label}
                            className={`flex items-center gap-2 rounded-[7px] px-2 py-1.5 text-[12px] font-medium ${
                              item.active
                                ? "bg-white text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.05)] ring-1 ring-[#E5E5E5]"
                                : "text-[#626262]"
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span className="truncate">{item.label}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="mt-6 rounded-[8px] border border-[#E5E5E5] bg-white p-2.5">
                    <div className="font-mono-label text-[9.5px] uppercase tracking-[0.06em] text-[#626262]">
                      Active Goal
                    </div>
                    <div className="mt-1 text-[11.5px] font-medium leading-[1.35] text-[#111111]">
                      Qualified demos · Q2
                    </div>
                  </div>
                </aside>

                {/* Center Growth Overview */}
                <div className="p-4 sm:p-5 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-[#626262]">
                        Growth Overview · Illustrative Data
                      </div>
                      <h2 className="mt-0.5 text-[16px] font-medium tracking-[-0.02em] text-[#111111] sm:text-[18px]">
                        Cross-channel momentum
                      </h2>
                    </div>

                    {/* Interactive channel filter pills */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {HERO_CHANNELS.map((ch) => {
                        const isSelected = activeChannel === ch.id;
                        return (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() =>
                              setActiveChannel((prev) => (prev === ch.id ? null : ch.id))
                            }
                            aria-pressed={isSelected}
                            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-all"
                            style={{
                              backgroundColor: isSelected ? ch.bg : "#F5F5F3",
                              color: isSelected ? ch.text : "#454545",
                              boxShadow: isSelected ? `inset 0 0 0 1px ${ch.color}` : "none",
                            }}
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: ch.color }}
                              aria-hidden="true"
                            />
                            {ch.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Multi-channel SVG Chart */}
                  <div className="mt-4 rounded-[10px] border border-[#E5E5E5] bg-[#FCFCFB] p-3.5">
                    <svg
                      viewBox="0 0 480 154"
                      className="h-[132px] w-full sm:h-[154px]"
                      role="img"
                      aria-label="Illustrative multi-channel growth trend chart across Content, Paid, SEO, GEO, and Conversion"
                    >
                      {/* Horizontal gridlines */}
                      {[28, 64, 100, 136].map((y) => (
                        <line
                          key={y}
                          x1="0"
                          y1={y}
                          x2="480"
                          y2={y}
                          stroke="#ECECEB"
                          strokeWidth="1"
                          strokeDasharray="3 4"
                        />
                      ))}

                      {HERO_CHANNELS.map((ch) => {
                        const dimmed = activeChannel !== null && activeChannel !== ch.id;
                        return (
                          <path
                            key={ch.id}
                            d={ch.d}
                            fill="none"
                            stroke={ch.color}
                            strokeWidth={activeChannel === ch.id ? 3 : 2.2}
                            strokeLinecap="round"
                            opacity={dimmed ? 0.18 : 1}
                            style={{ transition: "opacity 220ms ease, stroke-width 220ms ease" }}
                          />
                        );
                      })}
                    </svg>
                    <div className="mt-2 flex items-center justify-between font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#757575]">
                      <span>Week 1</span>
                      <span>Week 4</span>
                      <span>Week 8</span>
                      <span>Week 12 (Illustrative)</span>
                    </div>
                  </div>

                  {/* Active workspace tasks */}
                  <div className="mt-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-[#626262]">
                        Coordinated tasks
                      </span>
                      <span className="text-[11px] text-[#626262]">
                        Human review before execution
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {HERO_TASKS.map((task) => (
                        <div
                          key={task.title}
                          className="flex items-center justify-between gap-3 rounded-[8px] border border-[#E5E5E5] bg-white px-3 py-2 text-[12.5px]"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
                              style={{ backgroundColor: task.accent }}
                              aria-hidden="true"
                            />
                            <span className="truncate font-medium text-[#111111]">
                              {task.title}
                            </span>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <span
                              className="hidden rounded px-2 py-0.5 text-[10.5px] font-medium sm:inline-block"
                              style={{ backgroundColor: task.surface, color: task.text }}
                            >
                              {task.channel}
                            </span>
                            <span className="font-mono-label rounded bg-[#F5F5F3] px-2 py-0.5 text-[10px] uppercase tracking-[0.04em] text-[#454545]">
                              {task.state}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Pane: Jarvis */}
                <div className="flex flex-col justify-between bg-[#FAFAFA] p-4 sm:p-5 lg:col-span-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center gap-1.5">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-[5px] bg-[#111111] text-white">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span className="text-[13px] font-semibold tracking-[-0.01em] text-[#111111]">
                          Jarvis
                        </span>
                      </div>
                      <span className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#626262]">
                        Context active
                      </span>
                    </div>

                    <div className="mt-3.5 rounded-[10px] border border-[#E5E5E5] bg-white p-3 text-[12.5px] leading-[1.45] text-[#262626]">
                      “What should we prioritize this week to improve demo conversion?”
                    </div>

                    <div className="mt-3 space-y-2.5 rounded-[10px] border border-[#E5E5E5] bg-white p-3 text-[12px] leading-[1.5] text-[#454545]">
                      <div className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#626262]">
                        Proposed sprint focus
                      </div>
                      <p>
                        Based on your <strong className="font-medium text-[#111111]">Memory</strong>{" "}
                        brief, align the buyer comparison guide with a clearer interactive demo stage on{" "}
                        <span className="font-mono-label text-[11px]">/demo</span>.
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <span className="rounded bg-[#F4F2FE] px-2 py-0.5 text-[10.5px] font-medium text-[#473699]">
                          Content brief
                        </span>
                        <span className="rounded bg-[#FEF6EB] px-2 py-0.5 text-[10.5px] font-medium text-[#854B0A]">
                          EXP-14 staged
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 border-t border-[#E5E5E5] pt-3">
                    <div className="flex items-center justify-between rounded-[8px] border border-[#E5E5E5] bg-white px-3 py-2 text-[12px] text-[#626262]">
                      <span>Ask Jarvis to plan…</span>
                      <span className="font-mono-label rounded bg-[#F5F5F3] px-1.5 py-0.5 text-[9.5px] uppercase text-[#626262]">
                        Review mode
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </BrowserFrame>
          </ProductStage>
        </div>
      </div>
    </section>
  );
}
