import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Eyebrow } from "@/components/Eyebrow";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Product walkthrough, upcoming growth playbooks and frequently asked questions for Colift.",
};

export default function ResourcesPage() {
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
          <Eyebrow>Resources</Eyebrow>
          <h1 className="mt-4 text-[38px] font-medium leading-[1.06] tracking-[-0.04em] text-[#111111] md:text-[54px]">
            Guides and product documentation.
          </h1>
          <p className="mt-4 max-w-[600px] text-[17px] leading-[1.6] text-[#626262]">
            Our structured growth playbooks and editorial guides are currently in preparation. Explore the interactive product walkthrough or common questions below.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href="/#walkthrough"
            className="group rounded-[14px] border border-[#E5E5E5] bg-[#FAFAFA] p-6 transition-colors hover:border-[#111111]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[#626262]">
                Interactive
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#626262] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#111111]" />
            </div>
            <h2 className="mt-3 text-[20px] font-medium tracking-[-0.02em] text-[#111111]">
              Product walkthrough
            </h2>
            <p className="mt-2 text-[14.5px] leading-[1.55] text-[#626262]">
              Step through Understand, Plan, Execute and Learn inside the illustrative Colift workspace.
            </p>
          </Link>

          <Link
            href="/#faq"
            className="group rounded-[14px] border border-[#E5E5E5] bg-[#FAFAFA] p-6 transition-colors hover:border-[#111111]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[#626262]">
                Reference
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#626262] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#111111]" />
            </div>
            <h2 className="mt-3 text-[20px] font-medium tracking-[-0.02em] text-[#111111]">
              Frequently asked questions
            </h2>
            <p className="mt-2 text-[14.5px] leading-[1.55] text-[#626262]">
              Review confirmed workspace scope, human review principles and how early access works.
            </p>
          </Link>
        </div>

        <div className="mt-8 rounded-[14px] border border-dashed border-[#C4C5C7] bg-[#F5F5F3] p-6">
          <div className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[#626262]">
            Growth Playbooks · Coming Soon
          </div>
          <p className="mt-2 text-[15px] leading-[1.6] text-[#454545]">
            We do not publish placeholder articles. Playbooks covering cross-channel experimentation, GEO visibility audits and agency review workflows will be published here once verified.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
