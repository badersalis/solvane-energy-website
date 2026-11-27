"use client";

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  CUSTOMER_TYPES,
  SOLUTION_SLUGS,
  emptyQuote,
  parsePrefill,
  submitQuote,
  validateQuote,
  type QuoteErrors,
  type QuoteRequest,
} from "@/lib/quote";
import type { Dictionary } from "@/i18n/get-dictionary";

type T = Dictionary["contactPage"];

const field =
  "min-h-12 w-full rounded-[var(--radius-field)] border border-ink/15 bg-white px-4 py-3 text-ink outline-none transition-shadow focus:border-teal focus:ring-4 focus:ring-teal/15 aria-[invalid]:border-red-600";

export function QuoteForm({ t, solutionNames }: { t: T; solutionNames: Record<string, string> }) {
  const uid = useId();
  const [edits, setEdits] = useState<Partial<QuoteRequest>>({});
  const [usePrefill, setUsePrefill] = useState(true);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // Pre-fill from ?type=&solution=&kwh=&kwp= (whitelisted in parsePrefill). Empty during prerender.
  const search = useSyncExternalStore(
    () => () => {},
    () => window.location.search,
    () => "",
  );
  const prefill = useMemo(() => parsePrefill(new URLSearchParams(search)), [search]);
  const q: QuoteRequest = { ...emptyQuote(), ...(usePrefill ? prefill : {}), ...edits };
  const prefilled =
    usePrefill && prefill.monthlyKwh && prefill.systemKwp ? { kwh: prefill.monthlyKwh, kwp: prefill.systemKwp } : null;

  useEffect(() => {
    if (status === "done") successRef.current?.focus();
  }, [status]);

  const set = <K extends keyof QuoteRequest>(k: K, v: QuoteRequest[K]) => {
    setEdits((cur) => ({ ...cur, [k]: v }));
    if (errors[k as keyof QuoteErrors]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateQuote(q);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      summaryRef.current?.focus();
      return;
    }
    setStatus("sending");
    const res = await submitQuote(q);
    setStatus(res.ok ? "done" : "error");
  };

  const id = (k: string) => `${uid}-${k}`;
  const err = (k: keyof QuoteErrors) =>
    errors[k] ? (
      <p id={id(`${k}-err`)} className="mt-2 text-sm text-red-700">
        {t.errors[errors[k] as keyof T["errors"]]}
      </p>
    ) : null;
  const aria = (k: keyof QuoteErrors) =>
    errors[k] ? { "aria-invalid": true as const, "aria-describedby": id(`${k}-err`) } : {};

  if (status === "done") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-[var(--radius-card)] bg-forest p-8 text-white outline-none sm:p-12"
      >
        <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-full bg-lagoon text-2xl">
          ✓
        </span>
        <h2 className="mt-8 text-3xl font-semibold tracking-tight">{t.successTitle}</h2>
        <p className="mt-4 max-w-[48ch] leading-relaxed text-white/75">{t.successText}</p>
        <button
          type="button"
          onClick={() => {
            setEdits({});
            setUsePrefill(false);
            setErrors({});
            setStatus("idle");
          }}
          className="mt-8 min-h-12 rounded-full bg-white px-6 font-medium text-ink hover:bg-mist"
        >
          {t.again}
        </button>
      </div>
    );
  }

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-[var(--radius-card)] border border-ink/8 bg-white p-6 sm:p-10">
      <p className="mb-8 flex items-start gap-3 rounded-[var(--radius-field)] bg-mist p-4 text-sm text-ink-muted">
        <span aria-hidden="true" className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-electric" />
        {t.demoNote}
      </p>

      {prefilled && (
        <p className="mb-8 rounded-[var(--radius-field)] border border-teal/30 bg-teal/5 p-4 text-sm text-teal">
          {t.prefilled.replace("{kwh}", prefilled.kwh).replace("{kwp}", prefilled.kwp)}
        </p>
      )}

      <div ref={summaryRef} tabIndex={-1} aria-live="assertive" className="outline-none">
        {errorCount > 0 && (
          <p className="mb-8 rounded-[var(--radius-field)] border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            {t.errors.summary}
          </p>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={id("name")} className="mb-2 block text-sm font-medium text-ink">
            {t.fields.name} <span aria-hidden="true" className="text-teal">*</span>
          </label>
          <input id={id("name")} autoComplete="name" required value={q.name} onChange={(e) => set("name", e.target.value)} className={field} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={id("email")} className="mb-2 block text-sm font-medium text-ink">
            {t.fields.email} <span aria-hidden="true" className="text-teal">*</span>
          </label>
          <input id={id("email")} type="email" autoComplete="email" required value={q.email} onChange={(e) => set("email", e.target.value)} className={field} {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor={id("phone")} className="mb-2 block text-sm font-medium text-ink">
            {t.fields.phone}
          </label>
          <input id={id("phone")} type="tel" autoComplete="tel" value={q.phone} onChange={(e) => set("phone", e.target.value)} className={field} {...aria("phone")} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor={id("country")} className="mb-2 block text-sm font-medium text-ink">
            {t.fields.country} <span aria-hidden="true" className="text-teal">*</span>
          </label>
          <input id={id("country")} autoComplete="country-name" required value={q.country} onChange={(e) => set("country", e.target.value)} className={field} {...aria("country")} />
          {err("country")}
        </div>
      </div>

      <fieldset className="mt-8" {...(errors.customerType ? { "aria-describedby": id("customerType-err") } : {})}>
        <legend className="mb-3 text-sm font-medium text-ink">
          {t.fields.customerType} <span aria-hidden="true" className="text-teal">*</span>
        </legend>
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {CUSTOMER_TYPES.map((c) => (
            <label
              key={c}
              className="flex min-h-12 cursor-pointer items-center rounded-[var(--radius-field)] border border-ink/12 px-4 text-sm text-ink transition-colors hover:border-ink/40 has-[:checked]:border-forest has-[:checked]:bg-forest has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-electric"
            >
              <input type="radio" name="customerType" value={c} checked={q.customerType === c} onChange={() => set("customerType", c)} className="sr-only" />
              {t.customerTypes[c]}
            </label>
          ))}
        </div>
        {err("customerType")}
      </fieldset>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={id("solution")} className="mb-2 block text-sm font-medium text-ink">
            {t.fields.solution}
          </label>
          <select id={id("solution")} value={q.solution} onChange={(e) => set("solution", e.target.value as QuoteRequest["solution"])} className={field}>
            <option value="">{t.choose}</option>
            {SOLUTION_SLUGS.map((s) => (
              <option key={s} value={s}>
                {solutionNames[s]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={id("kwh")} className="mb-2 block text-sm font-medium text-ink">
            {t.fields.monthlyKwh}
          </label>
          <input id={id("kwh")} type="number" inputMode="numeric" min={0} value={q.monthlyKwh} onChange={(e) => set("monthlyKwh", e.target.value)} className={`${field} tabular`} />
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor={id("message")} className="mb-2 block text-sm font-medium text-ink">
          {t.fields.message}
        </label>
        <textarea id={id("message")} rows={5} maxLength={2000} value={q.message} onChange={(e) => set("message", e.target.value)} className={`${field} resize-y`} />
      </div>

      {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>{t.fields.website}</label>
        <input id={id("website")} name="website" tabIndex={-1} autoComplete="off" value={q.website} onChange={(e) => set("website", e.target.value)} />
      </div>

      <div className="mt-8">
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-muted">
          <input
            type="checkbox"
            checked={q.consent}
            onChange={(e) => set("consent", e.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-teal)]"
            {...aria("consent")}
          />
          <span>
            {t.fields.consent} <span aria-hidden="true" className="text-teal">*</span>
          </span>
        </label>
        {err("consent")}
      </div>

      {status === "error" && <p className="mt-6 text-sm text-red-700">{t.errors.network}</p>}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-10 inline-flex min-h-12 items-center gap-3 rounded-full bg-forest px-8 font-medium text-white transition-colors hover:bg-pine disabled:opacity-70"
      >
        {status === "sending" && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />}
        {status === "sending" ? t.sending : t.submit}
      </button>
    </form>
  );
}
