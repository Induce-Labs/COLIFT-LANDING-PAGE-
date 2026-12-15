"use client";

import Link from "next/link";
import { ColiftLogo } from "./ColiftLogo";
import { useDemoModal } from "./DemoContext";

export function Footer() {
  const { openDemo } = useDemoModal();

  return (
    <footer className="border-t border-white/10 bg-[#111111] text-white">
      <div className="mx-auto max-w-[1240px] px-5 py-14 md:px-12 md:py-16 lg:px-[60px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label="Colift home"
              className="inline-flex items-center rounded-[6px] focus-visible:outline-white"
            >
              <ColiftLogo variant="white" className="h-6 w-auto" />
            </Link>
            <p className="mt-4 max-w-[340px] text-[15px] leading-[1.55] text-white/70">
              The agentic operating system for business growth. Set the direction. Coordinate the work. Learn what drives growth.
            </p>
            <p className="mt-5 font-mono-label text-[11px] uppercase tracking-[0.08em] text-white/45">
              Illustrative product preview · Early access via demo request
            </p>
          </div>

          {/* Navigation columns */}
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7"
          >
            <div>
              <div className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-white/45">
                Platform
              </div>
              <ul className="mt-4 space-y-2.5 text-[14px] text-white/75">
                <li>
                  <Link href="/#walkthrough" className="transition-colors hover:text-white">
                    Overview
                  </Link>
                </li>
                <li>
                  <Link href="/#jarvis" className="transition-colors hover:text-white">
                    Jarvis
                  </Link>
                </li>
                <li>
                  <Link href="/#agents" className="transition-colors hover:text-white">
                    Specialized Agents
                  </Link>
                </li>
                <li>
                  <Link href="/#experimental-board" className="transition-colors hover:text-white">
                    Experimental Board
                  </Link>
                </li>
                <li>
                  <Link href="/#schedule" className="transition-colors hover:text-white">
                    Schedule
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-white/45">
                Resources
              </div>
              <ul className="mt-4 space-y-2.5 text-[14px] text-white/75">
                <li>
                  <Link href="/#walkthrough" className="transition-colors hover:text-white">
                    Product walkthrough
                  </Link>
                </li>
                <li>
                  <Link href="/resources" className="transition-colors hover:text-white">
                    Growth playbooks
                  </Link>
                </li>
                <li>
                  <Link href="/#customers" className="transition-colors hover:text-white">
                    Customers
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="transition-colors hover:text-white">
                    FAQs
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-white/45">
                Company
              </div>
              <ul className="mt-4 space-y-2.5 text-[14px] text-white/75">
                <li>
                  <Link href="/careers" className="transition-colors hover:text-white">
                    Careers
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openDemo("Footer contact")}
                    className="text-left transition-colors hover:text-white"
                  >
                    Contact
                  </button>
                </li>
                <li>
                  <Link href="/demo" className="transition-colors hover:text-white">
                    Get a demo
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} Colift. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-white/50">
            <span>Privacy Policy (pending publication)</span>
            <span aria-hidden="true">·</span>
            <span>Terms of Service (pending publication)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
