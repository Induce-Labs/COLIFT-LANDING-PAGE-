import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Eyebrow } from "@/components/Eyebrow";

export const metadata: Metadata = {
  title: "Careers",
  description: "Connect with the Colift team building the agentic growth workspace.",
};

export default function CareersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111111]">
      <Header />
      <main className="mx-auto w-full max-w-[960px] flex-1 px-5 py-16 md:px-12 md:py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#626262] transition-colors hover:text-[#111111]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to homepage</span>
        </Link>

        <div className="mt-8">
          <Eyebrow>Careers</Eyebrow>
          <h1 className="mt-4 text-[38px] font-medium leading-[1.06] tracking-[-0.04em] text-[#111111] md:text-[54px]">
            Build the operating system for business growth.
          </h1>
          <p className="mt-4 max-w-[600px] text-[17px] leading-[1.6] text-[#626262]">
            We are building Colift around craft, clarity and practical AI systems that keep human judgment at the center.
          </p>
        </div>

        <div className="mt-12 rounded-[16px] border border-[#E5E5E5] bg-[#F5F5F3] p-7 md:p-9">
          <div className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[#626262]">
            Open Roles
          </div>
          <h2 className="mt-2.5 text-[22px] font-medium tracking-[-0.025em] text-[#111111]">
            No public openings listed right now.
          </h2>
          <p className="mt-2.5 max-w-[560px] text-[15px] leading-[1.6] text-[#626262]">
            We prefer to publish roles only when an active search is open. If you are an engineer, designer or growth operator interested in future opportunities with Colift, feel free to reach out via our contact form.
          </p>
          <div className="mt-6">
            <Link
              href="/demo"
              className="inline-flex h-10 items-center gap-1.5 rounded-[8px] bg-[#111111] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[#262626]"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
