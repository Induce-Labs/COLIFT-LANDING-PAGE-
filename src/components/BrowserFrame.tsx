import React from "react";

interface BrowserFrameProps {
  title?: string;
  badge?: string;
  rightSlot?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function BrowserFrame({
  title = "Colift Workspace",
  badge = "Illustrative workspace",
  rightSlot,
  children,
  className = "",
}: BrowserFrameProps) {
  return (
    <div
      className={`rounded-[16px] bg-white/30 p-[5px] md:p-[6px] ring-1 ring-white/45 backdrop-blur-md shadow-[0_24px_60px_-18px_rgba(17,17,17,0.34)] ${className}`}
    >
      <div className="overflow-hidden rounded-[12px] border border-[#E5E5E5] bg-white text-[#111111]">
        {/* Slim authentic product title bar (no fake URL bar links) */}
        <div className="flex items-center justify-between gap-3 border-b border-[#E5E5E5] bg-[#FAFAFA] px-3.5 py-2.5 md:px-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#D4D5D7]" />
              <span className="h-2 w-2 rounded-full bg-[#D4D5D7]" />
              <span className="h-2 w-2 rounded-full bg-[#D4D5D7]" />
            </span>
            <span className="h-3.5 w-px bg-[#E5E5E5]" aria-hidden="true" />
            <span className="truncate text-[12px] font-medium tracking-[-0.01em] text-[#111111]">
              {title}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {rightSlot}
            {badge && (
              <span className="font-mono-label hidden rounded bg-[#F5F5F3] px-2 py-0.5 text-[10px] uppercase tracking-[0.06em] text-[#626262] ring-1 ring-[#E5E5E5] sm:inline-block">
                {badge}
              </span>
            )}
          </div>
        </div>
        {/* Application canvas */}
        <div className="bg-white">{children}</div>
      </div>
    </div>
  );
}
