"use client";

import React, { useId, useState } from "react";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";

interface DemoFormProps {
  contextLabel?: string;
  onCancel?: () => void;
  autoFocusFirst?: boolean;
}

interface FormValues {
  name: string;
  email: string;
  company: string;
  website: string;
  objective: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  website?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function DemoForm({
  contextLabel,
  onCancel,
  autoFocusFirst = false,
}: DemoFormProps) {
  const baseId = useId();
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    company: "",
    website: "",
    objective: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [previewValidated, setPreviewValidated] = useState(false);

  const validate = (next: FormValues): FormErrors => {
    const e: FormErrors = {};
    if (!next.name.trim()) {
      e.name = "Please enter your name.";
    }
    if (!next.email.trim()) {
      e.email = "Please enter your work email.";
    } else if (!EMAIL_RE.test(next.email.trim())) {
      e.email = "Please enter a valid email address (for example, alex@company.com).";
    }
    if (!next.company.trim()) {
      e.company = "Please enter your company or team name.";
    }
    if (next.website.trim()) {
      const candidate = next.website.trim();
      const normalized = /^https?:\/\//i.test(candidate)
        ? candidate
        : `https://${candidate}`;
      try {
        const parsed = new URL(normalized);
        if (!parsed.hostname.includes(".")) {
          e.website = "Please enter a valid website domain (for example, yourcompany.com).";
        }
      } catch {
        e.website = "Please enter a valid website URL.";
      }
    }
    return e;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setPreviewValidated(false);
      const firstKey = Object.keys(nextErrors)[0];
      const el = document.getElementById(`${baseId}-${firstKey}`);
      el?.focus();
      return;
    }
    setPreviewValidated(true);
  };

  const updateField = (field: keyof FormValues, val: string) => {
    const next = { ...values, [field]: val };
    setValues(next);
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field as keyof FormErrors];
        return copy;
      });
    }
    if (previewValidated) {
      setPreviewValidated(false);
    }
  };

  const errorList = Object.entries(errors);

  return (
    <div className="space-y-5">
      {/* Honest preview banner */}
      <div className="flex items-start gap-2.5 rounded-[10px] border border-[#E5E5E5] bg-[#F5F5F3] px-3.5 py-3 text-[13px] leading-[1.45] text-[#454545]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#626262]" aria-hidden="true" />
        <div>
          <span className="font-medium text-[#111111]">Preview form:</span>{" "}
          No live intake backend is connected in this environment yet. Submitting validates your details locally and will not transmit or store your data.
          {contextLabel && (
            <span className="mt-1 block font-mono-label text-[11px] uppercase tracking-[0.06em] text-[#626262]">
              Requested from: {contextLabel}
            </span>
          )}
        </div>
      </div>

      {errorList.length > 0 && (
        <div
          role="alert"
          className="rounded-[10px] border border-[#B42318]/30 bg-[#FEF3F2] px-3.5 py-3 text-[13px] text-[#7A271A]"
        >
          <div className="flex items-center gap-2 font-medium">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            Please review the highlighted fields
          </div>
          <ul className="mt-1.5 list-disc space-y-0.5 pl-5">
            {errorList.map(([key, msg]) => (
              <li key={key}>{msg}</li>
            ))}
          </ul>
        </div>
      )}

      {previewValidated && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-[10px] border border-[#185E41]/25 bg-[#EDF9F3] px-4 py-3.5 text-[13.5px] leading-[1.5] text-[#185E41]"
        >
          <div className="flex items-center gap-2 font-medium">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            Form validated locally (preview only — not submitted)
          </div>
          <p className="mt-1 text-[#185E41]/90">
            All required fields for <span className="font-medium">{values.company}</span> passed validation. Once a live demo intake endpoint is configured, requests from this form will be sent to the Colift team.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${baseId}-name`}
              className="mb-1.5 block text-[13px] font-medium text-[#111111]"
            >
              Full name <span className="text-[#626262]">*</span>
            </label>
            <input
              id={`${baseId}-name`}
              name="name"
              type="text"
              required
              autoComplete="name"
              autoFocus={autoFocusFirst}
              value={values.name}
              onChange={(e) => updateField("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${baseId}-name-err` : undefined}
              placeholder="Alex Rivera"
              className={`h-11 w-full rounded-[8px] border bg-white px-3.5 text-[14px] text-[#111111] placeholder:text-[#8E8E8E] transition-colors focus:border-[#111111] focus:outline-none ${
                errors.name ? "border-[#B42318]" : "border-[#D4D5D7]"
              }`}
            />
            {errors.name && (
              <p id={`${baseId}-name-err`} className="mt-1 text-[12px] text-[#B42318]">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${baseId}-email`}
              className="mb-1.5 block text-[13px] font-medium text-[#111111]"
            >
              Work email <span className="text-[#626262]">*</span>
            </label>
            <input
              id={`${baseId}-email`}
              name="email"
              type="email"
              required
              autoComplete="email"
              value={values.email}
              onChange={(e) => updateField("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${baseId}-email-err` : undefined}
              placeholder="alex@company.com"
              className={`h-11 w-full rounded-[8px] border bg-white px-3.5 text-[14px] text-[#111111] placeholder:text-[#8E8E8E] transition-colors focus:border-[#111111] focus:outline-none ${
                errors.email ? "border-[#B42318]" : "border-[#D4D5D7]"
              }`}
            />
            {errors.email && (
              <p id={`${baseId}-email-err`} className="mt-1 text-[12px] text-[#B42318]">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${baseId}-company`}
              className="mb-1.5 block text-[13px] font-medium text-[#111111]"
            >
              Company <span className="text-[#626262]">*</span>
            </label>
            <input
              id={`${baseId}-company`}
              name="company"
              type="text"
              required
              autoComplete="organization"
              value={values.company}
              onChange={(e) => updateField("company", e.target.value)}
              aria-invalid={Boolean(errors.company)}
              aria-describedby={errors.company ? `${baseId}-company-err` : undefined}
              placeholder="Acme Corp"
              className={`h-11 w-full rounded-[8px] border bg-white px-3.5 text-[14px] text-[#111111] placeholder:text-[#8E8E8E] transition-colors focus:border-[#111111] focus:outline-none ${
                errors.company ? "border-[#B42318]" : "border-[#D4D5D7]"
              }`}
            />
            {errors.company && (
              <p id={`${baseId}-company-err`} className="mt-1 text-[12px] text-[#B42318]">
                {errors.company}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${baseId}-website`}
              className="mb-1.5 block text-[13px] font-medium text-[#111111]"
            >
              Website <span className="font-normal text-[#626262]">(optional)</span>
            </label>
            <input
              id={`${baseId}-website`}
              name="website"
              type="url"
              autoComplete="url"
              value={values.website}
              onChange={(e) => updateField("website", e.target.value)}
              aria-invalid={Boolean(errors.website)}
              aria-describedby={errors.website ? `${baseId}-website-err` : undefined}
              placeholder="company.com"
              className={`h-11 w-full rounded-[8px] border bg-white px-3.5 text-[14px] text-[#111111] placeholder:text-[#8E8E8E] transition-colors focus:border-[#111111] focus:outline-none ${
                errors.website ? "border-[#B42318]" : "border-[#D4D5D7]"
              }`}
            />
            {errors.website && (
              <p id={`${baseId}-website-err`} className="mt-1 text-[12px] text-[#B42318]">
                {errors.website}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor={`${baseId}-objective`}
            className="mb-1.5 block text-[13px] font-medium text-[#111111]"
          >
            Primary growth objective{" "}
            <span className="font-normal text-[#626262]">(optional)</span>
          </label>
          <textarea
            id={`${baseId}-objective`}
            name="objective"
            rows={3}
            value={values.objective}
            onChange={(e) => updateField("objective", e.target.value)}
            placeholder="e.g. Coordinate content, SEO/GEO, and landing page experiments to grow qualified demos."
            className="w-full rounded-[8px] border border-[#D4D5D7] bg-white px-3.5 py-2.5 text-[14px] text-[#111111] placeholder:text-[#8E8E8E] transition-colors focus:border-[#111111] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex h-11 items-center justify-center rounded-[8px] border border-[#E5E5E5] bg-white px-4 text-[14px] font-medium text-[#111111] transition-colors hover:bg-[#F5F5F3]"
            >
              Close
            </button>
          )}
          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center rounded-[8px] bg-[#111111] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#2A2A2A]"
          >
            Validate preview request
          </button>
        </div>
      </form>
    </div>
  );
}
