"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { ColiftLogo } from "./ColiftLogo";
import { PLATFORM_MENU, RESOURCES_MENU } from "@/data/content";
import { useDemoModal } from "./DemoContext";

type DropdownKey = "platform" | "resources" | null;

export function Header() {
  const { openDemo } = useDemoModal();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<DropdownKey>(null);

  const headerRef = useRef<HTMLElement>(null);
  const platformTriggerRef = useRef<HTMLButtonElement>(null);
  const resourcesTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (openDropdown) {
          const trigger =
            openDropdown === "platform"
              ? platformTriggerRef.current
              : resourcesTriggerRef.current;
          setOpenDropdown(null);
          trigger?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
          mobileToggleRef.current?.focus();
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openDropdown, mobileOpen]);

  // Focus management for mobile drawer
  useEffect(() => {
    if (mobileOpen) {
      const firstFocusable = mobileMenuRef.current?.querySelector<HTMLElement>(
        "button, a[href]"
      );
      firstFocusable?.focus();
    }
  }, [mobileOpen]);

  const toggleDropdown = (key: DropdownKey) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 w-full transition-[background-color,border-color,backdrop-filter] duration-200 ${
        scrolled
          ? "border-b border-[#E5E5E5] bg-white/85 backdrop-blur-md"
          : "border-b border-transparent bg-white"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 md:px-12 lg:px-[60px]">
        {/* Left: Colift Wordmark */}
        <Link
          href="/"
          aria-label="Colift home"
          onClick={() => {
            setOpenDropdown(null);
            setMobileOpen(false);
          }}
          className="inline-flex items-center rounded-[6px] py-1 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <ColiftLogo variant="dark" className="h-[22px] w-auto md:h-6" priority />
        </Link>

        {/* Center: Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {/* Platform Dropdown */}
          <div className="relative">
            <button
              ref={platformTriggerRef}
              type="button"
              aria-expanded={openDropdown === "platform"}
              aria-haspopup="true"
              aria-controls="nav-platform-panel"
              onClick={() => toggleDropdown("platform")}
              className={`inline-flex h-9 items-center gap-1 rounded-[8px] px-3 text-[14px] font-medium tracking-[-0.01em] transition-colors ${
                openDropdown === "platform"
                  ? "bg-[#F5F5F3] text-[#111111]"
                  : "text-[#3B3B3B] hover:bg-[#F5F5F3] hover:text-[#111111]"
              }`}
            >
              Platform
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openDropdown === "platform" ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === "platform" && (
              <div
                id="nav-platform-panel"
                className="absolute left-1/2 top-[calc(100%+10px)] w-[540px] -translate-x-1/2 rounded-[14px] border border-[#E5E5E5] bg-white p-2.5 shadow-[0_20px_48px_-14px_rgba(17,17,17,0.14)]"
              >
                <div className="grid grid-cols-2 gap-1">
                  {PLATFORM_MENU.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className="group rounded-[10px] px-3 py-2.5 transition-colors hover:bg-[#F5F5F3]"
                    >
                      <div className="text-[13.5px] font-medium text-[#111111]">
                        {item.label}
                      </div>
                      <p className="mt-0.5 text-[12px] leading-[1.4] text-[#626262]">
                        {item.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Resources Dropdown */}
          <div className="relative">
            <button
              ref={resourcesTriggerRef}
              type="button"
              aria-expanded={openDropdown === "resources"}
              aria-haspopup="true"
              aria-controls="nav-resources-panel"
              onClick={() => toggleDropdown("resources")}
              className={`inline-flex h-9 items-center gap-1 rounded-[8px] px-3 text-[14px] font-medium tracking-[-0.01em] transition-colors ${
                openDropdown === "resources"
                  ? "bg-[#F5F5F3] text-[#111111]"
                  : "text-[#3B3B3B] hover:bg-[#F5F5F3] hover:text-[#111111]"
              }`}
            >
              Resources
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openDropdown === "resources" ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === "resources" && (
              <div
                id="nav-resources-panel"
                className="absolute left-1/2 top-[calc(100%+10px)] w-[320px] -translate-x-1/2 rounded-[14px] border border-[#E5E5E5] bg-white p-2 shadow-[0_20px_48px_-14px_rgba(17,17,17,0.14)]"
              >
                <div className="flex flex-col gap-0.5">
                  {RESOURCES_MENU.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className="rounded-[10px] px-3 py-2.5 transition-colors hover:bg-[#F5F5F3]"
                    >
                      <div className="text-[13.5px] font-medium text-[#111111]">
                        {item.label}
                      </div>
                      <p className="mt-0.5 text-[12px] leading-[1.4] text-[#626262]">
                        {item.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#customers"
            onClick={() => setOpenDropdown(null)}
            className="inline-flex h-9 items-center rounded-[8px] px-3 text-[14px] font-medium tracking-[-0.01em] text-[#3B3B3B] transition-colors hover:bg-[#F5F5F3] hover:text-[#111111]"
          >
            Customers
          </Link>

          <Link
            href="/careers"
            onClick={() => setOpenDropdown(null)}
            className="inline-flex h-9 items-center rounded-[8px] px-3 text-[14px] font-medium tracking-[-0.01em] text-[#3B3B3B] transition-colors hover:bg-[#F5F5F3] hover:text-[#111111]"
          >
            Careers
          </Link>
        </nav>

        {/* Right: Primary CTA + Mobile Trigger */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => openDemo("Header navigation")}
            className="inline-flex h-9 items-center gap-1 rounded-[8px] bg-[#111111] px-3.5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#2A2A2A]"
          >
            <span>Get a demo</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            ref={mobileToggleRef}
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="colift-mobile-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#E5E5E5] text-[#111111] transition-colors hover:bg-[#F5F5F3] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Navigation */}
      {mobileOpen && (
        <div
          id="colift-mobile-nav"
          ref={mobileMenuRef}
          className="border-t border-[#E5E5E5] bg-white px-5 pb-6 pt-4 shadow-[0_20px_40px_-12px_rgba(17,17,17,0.12)] lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#E5E5E5]">
            <div className="py-2">
              <button
                type="button"
                aria-expanded={mobileSection === "platform"}
                onClick={() =>
                  setMobileSection((prev) => (prev === "platform" ? null : "platform"))
                }
                className="flex w-full items-center justify-between py-2 text-left text-[15px] font-medium text-[#111111]"
              >
                <span>Platform</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#626262] transition-transform ${
                    mobileSection === "platform" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileSection === "platform" && (
                <div className="mt-1 space-y-1 pb-2 pl-2">
                  {PLATFORM_MENU.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-[8px] px-2.5 py-2 hover:bg-[#F5F5F3]"
                    >
                      <div className="text-[14px] font-medium text-[#111111]">
                        {item.label}
                      </div>
                      <div className="text-[12px] text-[#626262]">{item.description}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="py-2">
              <button
                type="button"
                aria-expanded={mobileSection === "resources"}
                onClick={() =>
                  setMobileSection((prev) => (prev === "resources" ? null : "resources"))
                }
                className="flex w-full items-center justify-between py-2 text-left text-[15px] font-medium text-[#111111]"
              >
                <span>Resources</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#626262] transition-transform ${
                    mobileSection === "resources" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileSection === "resources" && (
                <div className="mt-1 space-y-1 pb-2 pl-2">
                  {RESOURCES_MENU.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-[8px] px-2.5 py-2 hover:bg-[#F5F5F3]"
                    >
                      <div className="text-[14px] font-medium text-[#111111]">
                        {item.label}
                      </div>
                      <div className="text-[12px] text-[#626262]">{item.description}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/#customers"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-[15px] font-medium text-[#111111]"
            >
              Customers
            </Link>

            <Link
              href="/careers"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-[15px] font-medium text-[#111111]"
            >
              Careers
            </Link>

            <Link
              href="/demo"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-[15px] font-medium text-[#111111]"
            >
              Demo request page
            </Link>
          </nav>

          <div className="mt-4 pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openDemo("Mobile navigation");
              }}
              className="flex h-11 w-full items-center justify-center gap-1.5 rounded-[8px] bg-[#111111] text-[14px] font-medium text-white"
            >
              <span>Get a demo</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
