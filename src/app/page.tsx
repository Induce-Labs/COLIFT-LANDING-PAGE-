import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { AudienceStrip } from "@/components/AudienceStrip";
import { WorkspaceDemo } from "@/components/WorkspaceDemo";
import { MetricsSection } from "@/components/MetricsSection";
import { AgentDemo } from "@/components/AgentDemo";
import { JarvisSection } from "@/components/JarvisSection";
import { ExperimentDemo } from "@/components/ExperimentDemo";
import { ScheduleDemo } from "@/components/ScheduleDemo";
import { GrowthLoop } from "@/components/GrowthLoop";
import { AudienceTabs } from "@/components/AudienceTabs";
import { IntegrationsControl } from "@/components/IntegrationsControl";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111111]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[8px] focus:bg-[#111111] focus:px-4 focus:py-2 focus:text-[14px] focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        {/* 01 — Hero */}
        <Hero />
        {/* 02 — Audience strip */}
        <AudienceStrip />
        {/* 03 — Product walkthrough */}
        <WorkspaceDemo />
        {/* 04 — Evidence before promises */}
        <MetricsSection />
        {/* 05 — Specialized growth agents */}
        <AgentDemo />
        {/* 06 — Jarvis */}
        <JarvisSection />
        {/* 07 — Experimental Board & Schedule */}
        <ExperimentDemo />
        <ScheduleDemo />
        {/* 08 — How Colift works */}
        <GrowthLoop />
        {/* 09 — Who it is for */}
        <AudienceTabs />
        {/* 10 — Integrations and control */}
        <IntegrationsControl />
        {/* 11 — FAQs */}
        <FAQ />
        {/* 12 — Final CTA */}
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
}
