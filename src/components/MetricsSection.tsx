import { EXAMPLE_METRICS } from "@/data/content";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

function Sparkline({ points, color }: { points: number[]; color: string }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = Math.max(1, max - min);
  const w = 220;
  const h = 46;

  const coords = points.map((p, idx) => {
    const x = (idx / (points.length - 1)) * w;
    const y = h - 6 - ((p - min) / range) * (h - 14);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="h-11 w-full"
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={coords.join(" ")}
      />
    </svg>
  );
}

export function MetricsSection() {
  return (
    <section
      id="outcomes"
      aria-labelledby="outcomes-heading"
      className="border-y border-[#E5E5E5] bg-[#F5F5F3] py-20 md:py-28 lg:py-[132px]"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-12 lg:px-[60px]">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[640px]">
              <Eyebrow>Built around outcomes</Eyebrow>
              <h2
                id="outcomes-heading"
                className="mt-4 text-[34px] font-medium leading-[1.06] tracking-[-0.04em] text-[#111111] md:text-[50px] lg:text-[56px]"
              >
                Make every growth decision measurable.
              </h2>
            </div>
            <p className="max-w-[440px] text-[16px] leading-[1.55] text-[#626262]">
              Instead of treating content, campaigns and page edits as disconnected outputs, Colift links each brief, variant and experiment back to the metrics your team cares about.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EXAMPLE_METRICS.map((metric, idx) => (
            <Reveal key={metric.id} delayMs={idx * 70}>
              <article className="flex h-full flex-col justify-between rounded-[14px] border border-[#E5E5E5] bg-white p-5 transition-transform duration-200 hover:-translate-y-0.5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded px-2 py-0.5 text-[11px] font-medium"
                      style={{
                        backgroundColor: metric.surfaceColor,
                        color: metric.textColor,
                      }}
                    >
                      {metric.channel}
                    </span>
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#626262]">
                      Example metric
                    </span>
                  </div>

                  <h3 className="mt-4 text-[14.5px] font-medium text-[#626262]">
                    {metric.label}
                  </h3>
                  <div className="mt-1 text-[34px] font-medium leading-none tracking-[-0.04em] text-[#111111]">
                    {metric.value}
                  </div>
                  <div className="mt-1.5 font-mono-label text-[10px] uppercase tracking-[0.06em] text-[#767676]">
                    Illustrative data
                  </div>
                </div>

                <div className="mt-5">
                  <Sparkline points={metric.sparkline} color={metric.accentColor} />
                  <p className="mt-3 border-t border-[#E5E5E5] pt-3 text-[13px] leading-[1.45] text-[#626262]">
                    {metric.workflowLink}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={160}>
          <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-[12px] border border-[#E5E5E5] bg-white/80 px-5 py-4 text-[13.5px] text-[#626262] sm:flex-row sm:items-center">
            <p>
              <strong className="font-medium text-[#111111]">Evidence before promises:</strong>{" "}
              Figures above are synthetic examples showing how workspace initiatives map to target KPIs—not achieved Colift customer claims.
            </p>
            <span className="font-mono-label shrink-0 text-[10.5px] uppercase tracking-[0.08em] text-[#626262]">
              Illustrative model
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
