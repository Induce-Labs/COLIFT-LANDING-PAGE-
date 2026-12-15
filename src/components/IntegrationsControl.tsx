import { ShieldCheck } from "lucide-react";
import { CONTROL_PRINCIPLES, INTEGRATION_CATEGORIES } from "@/data/content";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

export function IntegrationsControl() {
  return (
    <section
      id="integrations"
      aria-labelledby="integrations-heading"
      className="bg-white py-20 md:py-28 lg:py-[136px]"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-12 lg:px-[60px]">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[640px]">
              <Eyebrow>Integrations &amp; control</Eyebrow>
              <h2
                id="integrations-heading"
                className="mt-4 text-[34px] font-medium leading-[1.06] tracking-[-0.04em] text-[#111111] md:text-[50px] lg:text-[56px]"
              >
                A workspace designed to fit your growth stack.
              </h2>
            </div>
            <p className="max-w-[440px] text-[16px] leading-[1.55] text-[#626262]">
              Colift is architected around five core growth categories. External tool connectors are being introduced progressively alongside workspace workflows.
            </p>
          </div>
        </Reveal>

        {/* Five integration categories without unverified third-party logos */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {INTEGRATION_CATEGORIES.map((item, idx) => (
            <Reveal key={item.category} delayMs={idx * 55}>
              <div className="flex h-full flex-col justify-between rounded-[14px] border border-[#E5E5E5] bg-[#FAFAFA] p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: item.accent }}
                      aria-hidden="true"
                    />
                    <span className="font-mono-label text-[9.5px] uppercase tracking-[0.06em] text-[#626262]">
                      {item.status}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[18px] font-medium tracking-[-0.02em] text-[#111111]">
                    {item.category}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.5] text-[#626262]">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Compact Human Review, Transparency & Control Panel */}
        <Reveal delayMs={120} className="mt-12 md:mt-16">
          <div className="rounded-[18px] border border-[#E5E5E5] bg-[#F5F5F3] p-6 md:p-8 lg:p-10">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#111111] text-white">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="font-mono-label text-[10.5px] uppercase tracking-[0.08em] text-[#626262]">
                    Design Principles
                  </div>
                  <h3 className="text-[20px] font-medium tracking-[-0.025em] text-[#111111]">
                    Human review, transparency and team control.
                  </h3>
                </div>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
              {CONTROL_PRINCIPLES.map((principle) => (
                <div
                  key={principle.title}
                  className="rounded-[12px] border border-[#E5E5E5] bg-white p-5"
                >
                  <h4 className="text-[16px] font-medium tracking-[-0.02em] text-[#111111]">
                    {principle.title}
                  </h4>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#626262]">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
