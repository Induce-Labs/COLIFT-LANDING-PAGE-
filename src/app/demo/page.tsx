import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Eyebrow } from "@/components/Eyebrow";
import { DemoForm } from "@/components/DemoForm";

export const metadata: Metadata = {
  title: "Get a Demo",
  description:
    "Request a walkthrough of the Colift agentic growth workspace.",
};

export default function DemoPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111111]">
      <Header />
      <main className="mx-auto w-full max-w-[720px] flex-1 px-5 py-14 md:px-12 md:py-20">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#626262] transition-colors hover:text-[#111111]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to homepage</span>
        </Link>

        <div className="mt-7">
          <Eyebrow>Get a demo</Eyebrow>
          <h1 className="mt-4 text-[36px] font-medium leading-[1.06] tracking-[-0.04em] text-[#111111] md:text-[48px]">
            Explore Colift for your team.
          </h1>
          <p className="mt-3 text-[16px] leading-[1.6] text-[#626262]">
            Share your team’s current channels and growth priorities to discuss how Jarvis, Memory and specialized workflows fit your process.
          </p>
        </div>

        <div className="mt-8 rounded-[16px] border border-[#E5E5E5] bg-white p-6 shadow-[0_12px_36px_-18px_rgba(17,17,17,0.12)] sm:p-8">
          <DemoForm contextLabel="Dedicated /demo page" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
