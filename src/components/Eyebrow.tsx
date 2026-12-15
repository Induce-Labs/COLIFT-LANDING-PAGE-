interface EyebrowProps {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}

export function Eyebrow({ children, dark = false, className = "" }: EyebrowProps) {
  const fill = dark ? "#FFFFFF" : "#111111";
  const textColor = dark ? "text-white/70" : "text-[#626262]";

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        aria-hidden="true"
        shapeRendering="crispEdges"
        className="shrink-0"
      >
        <rect className="eyebrow-px" x="0" y="0" width="2" height="2" fill={fill} style={{ animationDelay: "0s" }} />
        <rect className="eyebrow-px" x="4" y="0" width="2" height="2" fill={fill} style={{ animationDelay: "0.18s" }} />
        <rect className="eyebrow-px" x="8" y="0" width="2" height="2" fill={fill} style={{ animationDelay: "0.36s" }} />
        <rect className="eyebrow-px" x="0" y="4" width="2" height="2" fill={fill} style={{ animationDelay: "0.18s" }} />
        <rect className="eyebrow-px" x="4" y="4" width="2" height="2" fill={fill} style={{ animationDelay: "0.36s" }} />
        <rect className="eyebrow-px" x="8" y="4" width="2" height="2" fill={fill} style={{ animationDelay: "0.54s" }} />
        <rect className="eyebrow-px" x="0" y="8" width="2" height="2" fill={fill} style={{ animationDelay: "0.36s" }} />
        <rect className="eyebrow-px" x="4" y="8" width="2" height="2" fill={fill} style={{ animationDelay: "0.54s" }} />
        <rect className="eyebrow-px" x="8" y="8" width="2" height="2" fill={fill} style={{ animationDelay: "0.72s" }} />
      </svg>
      <span
        className={`font-mono-label text-[12px] md:text-[13px] uppercase tracking-[0.08em] leading-none ${textColor}`}
      >
        {children}
      </span>
    </div>
  );
}
