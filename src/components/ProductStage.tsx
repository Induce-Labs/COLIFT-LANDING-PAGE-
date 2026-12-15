import React from "react";
import { ParticleTerrain, TerrainFormation } from "./ParticleTerrain";

export type StageBackdrop = "poster" | "mist" | "sand" | "stone" | "dusk" | "earth";

interface ProductStageProps {
  backdrop?: StageBackdrop;
  formation?: TerrainFormation;
  showParticles?: boolean;
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}

const BACKDROP_STYLES: Record<StageBackdrop, string> = {
  poster:
    "linear-gradient(180deg, #A5B6BC 0%, #C7C6B6 26%, #6C7066 56%, #34352C 80%, #2C2117 100%)",
  mist:
    "radial-gradient(120% 90% at 20% 10%, #BCCACE 0%, #98ABB2 40%, #5B615A 78%, #31332C 100%)",
  sand:
    "radial-gradient(120% 90% at 80% 12%, #DCD6C0 0%, #B8B8A7 44%, #61655C 82%, #33342B 100%)",
  stone:
    "radial-gradient(120% 90% at 30% 15%, #B1BCC0 0%, #7C847E 45%, #464941 82%, #292A24 100%)",
  dusk:
    "radial-gradient(120% 90% at 70% 10%, #B8BEC4 0%, #7B7E79 44%, #45443C 80%, #2B241D 100%)",
  earth:
    "radial-gradient(120% 90% at 50% 8%, #CFC9B4 0%, #868576 42%, #474135 78%, #2E2218 100%)",
};

export function ProductStage({
  backdrop = "poster",
  formation = "wave",
  showParticles = true,
  children,
  className = "",
  innerClassName = "",
}: ProductStageProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[20px] border border-[#E5E5E5] ${className}`}
      style={{ background: BACKDROP_STYLES[backdrop] }}
    >
      {/* Soft atmospheric horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(75% 42% at 50% 24%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 70%), linear-gradient(180deg, rgba(17,17,17,0.04) 0%, rgba(17,17,17,0.28) 100%)",
        }}
      />

      {/* Film grain texture */}
      <div
        aria-hidden="true"
        className="bg-film-grain pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-overlay"
      />

      {/* Moving dotted terrain behind floating UI */}
      {showParticles && (
        <div className="pointer-events-none absolute inset-0">
          <ParticleTerrain
            theme="atmosphere"
            formation={formation}
            horizon={0.34}
            intensity={0.95}
          />
        </div>
      )}

      {/* Floating product application frame */}
      <div
        className={`relative z-10 mx-auto w-full px-3.5 py-6 sm:px-6 sm:py-8 md:px-10 md:py-12 lg:px-12 lg:py-14 ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
