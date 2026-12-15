import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/content";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-[#E5E5E5] bg-[#F5F5F3] py-20 md:py-28 lg:py-[132px]"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-12 lg:px-[60px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>FAQs</Eyebrow>
            <h2
              id="faq-heading"
              className="mt-4 text-[34px] font-medium leading-[1.06] tracking-[-0.04em] text-[#111111] md:text-[46px]"
            >
              Common questions.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.55] text-[#626262]">
              Straight answers on current workspace scope, how Jarvis coordinates channel agents, and what capabilities remain planned.
            </p>
          </Reveal>

          {/* Native <details>/<summary> accordion (non-exclusive per modern-web-guidance) */}
          <div className="colift-accordion divide-y divide-[#E5E5E5] rounded-[16px] border border-[#E5E5E5] bg-white px-5 sm:px-7 lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => (
              <details
                key={item.question}
                open={idx === 0}
                className="group py-5"
              >
                <summary className="flex cursor-pointer items-center gap-3 text-left text-[16.5px] font-medium leading-[1.35] tracking-[-0.015em] text-[#111111] transition-colors hover:text-[#454545] sm:text-[17.5px]">
                  <ChevronDown
                    className="h-4 w-4 shrink-0 -rotate-90 text-[#626262] transition-transform duration-200 group-open:rotate-0"
                    aria-hidden="true"
                  />
                  <span>{item.question}</span>
                </summary>
                <div className="pl-7 pt-3 text-[15px] leading-[1.65] text-[#626262]">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
