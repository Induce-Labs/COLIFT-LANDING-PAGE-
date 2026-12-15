"use client";

import React, { useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { AUDIENCE_TABS } from "@/data/content";
import { Eyebrow } from "./Eyebrow";
import { BrowserFrame } from "./BrowserFrame";
import { ProductStage } from "./ProductStage";
import { Reveal } from "./Reveal";
import { useDemoModal } from "./DemoContext";

export function AudienceTabs() {
  const { openDemo } = useDemoModal();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const active = AUDIENCE_TABS[selectedIdx];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const count = AUDIENCE_TABS.length;
    let next = selectedIdx;
    if (e.key === "ArrowRight") next = (selectedIdx + 1) % count;
    else if (e.key === "ArrowLeft") next = (selectedIdx - 1 + count) % count;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = count - 1;
    else return;
    e.preventDefault();
    setSelectedIdx(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      id="customers"
      aria-labelledby="who-heading"
      className="border-y border-[#E5E5E5] bg-[#F5F5F3] py-20 md:py-28 lg:py-[136px]"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-12 lg:px-[60px]">
        <Reveal>
          <div className="max-w-[700px]">
            <Eyebrow>Who it is for</Eyebrow>
            <h2
              id="who-heading"
              className="mt-4 text-[34px] font-medium leading-[1.06] tracking-[-0.04em] text-[#111111] md:text-[52px] lg:text-[58px]"
            >
              Built for the way your business grows.
            </h2>
          </div>
        </Reveal>

        {/* Single-row accessible tablist */}
        <div
          role="tablist"
          aria-label="Business types using Colift"
          onKeyDown={handleKeyDown}
          className="no-scrollbar mt-10 flex flex-row gap-2 overflow-x-auto border-b border-[#E5E5E5]"
        >
          {AUDIENCE_TABS.map((tab, idx) => {
            const selected = idx === selectedIdx;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`audience-tab-${tab.id}`}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setSelectedIdx(idx)}
                className={`colift-tab-underline relative shrink-0 px-4 py-3 text-[15px] font-medium tracking-[-0.01em] transition-colors ${
                  selected
                    ? "text-[#111111]"
                    : "text-[#626262] hover:text-[#111111]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Tab Panel */}
        <div
          role="tabpanel"
          aria-labelledby={`audience-tab-${active.id}`}
          className="mt-8 grid grid-cols-1 items-center gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-5">
            <h3 className="text-[26px] font-medium leading-[1.15] tracking-[-0.03em] text-[#111111] md:text-[32px]">
              {active.headline}
            </h3>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#626262]">
              {active.description}
            </p>
            <ul className="mt-6 space-y-3">
              {active.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 text-[14.5px] leading-[1.5] text-[#262626]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]"
                    aria-hidden="true"
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => openDemo(`Audience tab: ${active.label}`)}
                className="inline-flex h-11 items-center gap-1.5 rounded-[8px] bg-[#111111] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#262626]"
              >
                <span>Discuss your growth workflow</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ProductStage
              backdrop={
                selectedIdx === 0
                  ? "mist"
                  : selectedIdx === 1
                  ? "stone"
                  : selectedIdx === 2
                  ? "sand"
                  : "earth"
              }
              formation="wave"
              innerClassName="px-3.5 py-5 sm:px-6 sm:py-7 md:px-8 md:py-9"
            >
              <BrowserFrame title={active.workspaceTitle} badge="Illustrative workflow">
                <div className="space-y-4 p-4 sm:p-5">
                  <div className="rounded-[10px] border border-[#E5E5E5] bg-[#FAFAFA] px-3.5 py-2.5">
                    <div className="font-mono-label text-[9.5px] uppercase tracking-[0.08em] text-[#626262]">
                      Memory Context
                    </div>
                    <div className="mt-0.5 text-[12.5px] font-medium text-[#111111]">
                      {active.memorySnippet}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {active.activeChannels.map((ch) => (
                      <div
                        key={ch.task}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[#E5E5E5] bg-white px-3.5 py-3"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{ backgroundColor: ch.accent }}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <div className="truncate text-[13px] font-medium text-[#111111]">
                              {ch.task}
                            </div>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <span
                            className="rounded px-2 py-0.5 text-[10.5px] font-medium"
                            style={{ backgroundColor: ch.surface, color: ch.text }}
                          >
                            {ch.name}
                          </span>
                          <span className="font-mono-label rounded bg-[#F5F5F3] px-2 py-0.5 text-[10px] uppercase text-[#454545]">
                            {ch.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </BrowserFrame>
            </ProductStage>
          </div>
        </div>
      </div>
    </section>
  );
}
