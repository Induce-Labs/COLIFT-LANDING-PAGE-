"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { DemoForm } from "./DemoForm";
import { ColiftLogo } from "./ColiftLogo";

interface DemoContextValue {
  openDemo: (source?: string) => void;
  closeDemo: () => void;
}

const DemoContext = createContext<DemoContextValue>({
  openDemo: () => {},
  closeDemo: () => {},
});

export function useDemoModal() {
  return useContext(DemoContext);
}

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [sourceLabel, setSourceLabel] = useState<string | undefined>(undefined);

  const openDemo = useCallback((source?: string) => {
    setSourceLabel(source);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      setIsOpen(true);
    }
  }, []);

  const closeDemo = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setIsOpen(false);
  }, []);

  // Progressive fallback for click-outside when native closedby="any" is unsupported (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setIsOpen(false);
    };
    dialog.addEventListener("close", handleClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      dialog.setAttribute("closedby", "any");
      return () => dialog.removeEventListener("close", handleClose);
    }

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <DemoContext.Provider value={{ openDemo, closeDemo }}>
      {children}

      {/* Native modal <dialog>: browser provides top-layer, inert background, focus containment, Esc, and focus return */}
      <dialog
        ref={dialogRef}
        aria-labelledby="colift-demo-dialog-title"
        className="m-auto w-[calc(100%-24px)] max-w-[560px] rounded-[16px] border border-[#E5E5E5] bg-white p-0 text-[#111111] shadow-[0_28px_72px_-16px_rgba(17,17,17,0.32)]"
      >
        {isOpen && (
          <div className="p-6 sm:p-7">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <ColiftLogo variant="dark" className="mb-3 h-5 w-auto" />
                <h1
                  id="colift-demo-dialog-title"
                  className="text-[24px] font-medium leading-[1.15] tracking-[-0.03em] text-[#111111]"
                >
                  Request a Colift demo
                </h1>
                <p className="mt-1.5 text-[14px] leading-[1.5] text-[#626262]">
                  Share your growth priorities and we will walk through how Jarvis, Memory and specialized channel workflows fit your team.
                </p>
              </div>
              <button
                type="button"
                onClick={closeDemo}
                aria-label="Close demo dialog"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-[#E5E5E5] text-[#626262] transition-colors hover:bg-[#F5F5F3] hover:text-[#111111]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <DemoForm
              contextLabel={sourceLabel}
              onCancel={closeDemo}
              autoFocusFirst
            />
          </div>
        )}
      </dialog>
    </DemoContext.Provider>
  );
}
