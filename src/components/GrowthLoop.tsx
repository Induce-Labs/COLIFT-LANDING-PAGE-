"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Minus } from "lucide-react";
import { GROWTH_LOOP_STEPS, WORKFLOW_COMPARISON } from "@/data/content";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

export function GrowthLoop() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let visible = false;
    const node = sectionRef.current;
    if (!node) return;

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.2 }
    );
    io.observe(node);

    const timer = window.setInterval(() => {
      if (visible) {
        setActiveStep((prev) => (prev + 1) % GROWTH_LOOP_STEPS.length);
      }
    }, 3400);

    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <section
      id="growth-loop"
      ref={sectionRef}
      aria-labelledby="growth-loop-heading"
      className="bg-white py-20 md:py-28 lg:py-[136px]"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-12 lg:px-[60px]">
        <Reveal>
          <div className="max-w-[680px]">
            <Eyebrow>The growth loop</Eyebrow>
            <h2
              id="growth-loop-heading"
              className="mt-4 text-[34px] font-medium leading-[1.06] tracking-[-0.04em] text-[#111111] md:text-[52px] lg:text-[58px]"
            >
              Set the goal. Run the work. Learn and repeat.
            </h2>
            <p className="mt-5 max-w-[560px] text-[16px] leading-[1.55] text-[#626262] md:text-[18px]">
              Every campaign brief, page test and review note stays connected to the same workspace memory—so each cycle compounds on verified team learnings.
            </p>
          </div>
        </Reveal>

        {/* Four connected steps with dotted line progress */}
        <div className="relative mt-14">
          {/* Desktop horizontal dotted connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12%] right-[12%] top-[22px] hidden border-t border-dashed border-[#C4C5C7] lg:block"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GROWTH_LOOP_STEPS.map((item, idx) => {
              const isCurrent = idx === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  aria-pressed={isCurrent}
                  className={`relative flex flex-col justify-between rounded-[14px] border p-5 text-left transition-all duration-300 ${
                    isCurrent
                      ? "border-[#111111] bg-[#FAFAFA] shadow-[0_12px_28px_-14px_rgba(17,17,17,0.16)]"
                      : "border-[#E5E5E5] bg-white hover:border-[#C4C5C7]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-full font-mono-label text-[12px] transition-colors ${
                          isCurrent
                            ? "bg-[#111111] text-white"
                            : "border border-[#E5E5E5] bg-white text-[#626262]"
                        }`}
                      >
                        {item.step}
                      </span>
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: item.accent }}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-5 text-[22px] font-medium tracking-[-0.03em] text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.55] text-[#626262]">
                      {item.description}
                    </p>
                  </div>

                  {/* Real compact UI fragment */}
                  <div className="mt-5 rounded-[10px] border border-[#E5E5E5] bg-white p-3">
                    <div className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#626262]">
                      {item.fragmentLabel}
                    </div>
                    <div className="mt-1 text-[12.5px] font-medium text-[#111111]">
                      {item.fragmentDetail}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Honest Workflow Comparison */}
        <Reveal delayMs={100} className="mt-16 md:mt-20">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Disconnected Workflows */}
            <div className="rounded-[16px] border border-[#E5E5E5] bg-[#F5F5F3] p-6 md:p-8">
              <div className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[#626262]">
                Disconnected workflows
              </div>
              <h3 className="mt-2 text-[22px] font-medium tracking-[-0.03em] text-[#111111]">
                Scattered tools and manual handoffs
              </h3>
              <ul className="mt-6 space-y-3.5">
                {WORKFLOW_COMPARISON.disconnected.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[14.5px] leading-[1.5] text-[#626262]"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#D4D5D7] bg-white text-[#626262]">
                      <Minus className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Proposed Colift Workflow */}
            <div className="rounded-[16px] border border-[#111111] bg-[#111111] p-6 text-white md:p-8">
              <div className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-white/60">
                With Colift
              </div>
              <h3 className="mt-2 text-[22px] font-medium tracking-[-0.03em] text-white">
                Shared context, coordinated execution &amp; review
              </h3>
              <ul className="mt-6 space-y-3.5">
                {WORKFLOW_COMPARISON.colift.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[14.5px] leading-[1.5] text-white/85"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[#111111]">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
