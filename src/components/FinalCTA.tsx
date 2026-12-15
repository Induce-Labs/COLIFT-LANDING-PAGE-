"use client";

import { ArrowUpRight } from "lucide-react";
import { ColiftLogo } from "./ColiftLogo";
import { ParticleTerrain } from "./ParticleTerrain";
import { Reveal } from "./Reveal";
import { useDemoModal } from "./DemoContext";

export function FinalCTA() {
  const { openDemo } = useDemoModal();

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-[#111111] py-24 text-white md:py-32 lg:py-[152px]"
      style={{
        background:
          "linear-gradient(180deg, #16181A 0%, #262823 48%, #2E2318 100%)",
      }}
    >
      {/* Film grain */}
      <div
        aria-hidden="true"
        className="bg-film-grain pointer-events-none absolute inset-0 opacity-[0.2] mix-blend-overlay"
      />

      {/* Flowing silver dotted terrain */}
      <div className="pointer-events-none absolute inset-0">
        <ParticleTerrain
          theme="dark"
          formation="wave"
          horizon={0.28}
          intensity={1.05}
        />
      </div>

      {/* Readability vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 42%, rgba(17,17,17,0.35) 0%, rgba(17,17,17,0.72) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 text-center md:px-12 lg:px-[60px]">
        <Reveal>
          <div className="flex flex-col items-center">
            <ColiftLogo variant="white" className="h-7 w-auto md:h-8" />

            <h2
              id="final-cta-heading"
              className="mt-7 max-w-[760px] text-[38px] font-medium leading-[1.03] tracking-[-0.04em] text-white sm:text-[50px] md:text-[64px]"
            >
              Make your next growth move.
            </h2>

            <p className="mt-5 max-w-[520px] text-[16.5px] leading-[1.55] text-white/75 md:text-[18px]">
              Bring your growth strategy and execution into one coordinated workspace.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => openDemo("Final CTA section")}
                className="inline-flex h-12 items-center gap-1.5 rounded-[8px] bg-white px-6 text-[15px] font-medium text-[#111111] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5F5F3]"
              >
                <span>Get a demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
