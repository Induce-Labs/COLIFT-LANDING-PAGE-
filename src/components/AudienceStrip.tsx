import { AUDIENCE_STRIP_ITEMS } from "@/data/content";
import { Reveal } from "./Reveal";

function AudienceMark({ id }: { id: string }) {
  switch (id) {
    case "saas":
      return (
        <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-[#111111]" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
          <rect x="11.5" y="2.5" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
          <rect x="2.5" y="11.5" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="14.5" cy="14.5" r="3" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "agencies":
      return (
        <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-[#111111]" fill="none" aria-hidden="true">
          <circle cx="6.5" cy="10" r="3.8" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="13.5" cy="10" r="3.8" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "coaching":
      return (
        <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-[#111111]" fill="none" aria-hidden="true">
          <path d="M10 3L17 15.5H3L10 3Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="10" cy="11.5" r="1.4" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-[#111111]" fill="none" aria-hidden="true">
          <path d="M3 10H17M10 3V17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <rect x="5.5" y="5.5" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
  }
}

export function AudienceStrip() {
  return (
    <section
      aria-labelledby="audience-strip-heading"
      className="border-y border-[#E5E5E5] bg-[#F5F5F3] py-12 md:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-12 lg:px-[60px]">
        <Reveal>
          <p
            id="audience-strip-heading"
            className="text-center text-[15px] font-medium tracking-[-0.01em] text-[#626262] md:text-[16px]"
          >
            Built for teams that own their growth.
          </p>

          <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {AUDIENCE_STRIP_ITEMS.map((item) => (
              <li
                key={item.id}
                className="flex items-start gap-3 rounded-[12px] border border-[#E5E5E5] bg-white px-4 py-3.5 transition-colors hover:border-[#C4C5C7]"
              >
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#F5F5F3]">
                  <AudienceMark id={item.id} />
                </span>
                <div>
                  <div className="text-[14.5px] font-medium tracking-[-0.01em] text-[#111111]">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-[12.5px] text-[#626262]">{item.note}</div>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
