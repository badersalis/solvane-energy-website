"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import {
  CURRENCY_DEFAULTS,
  LOCATIONS,
  DEFAULT_CO2_KG_PER_KWH,
  defaultInput,
  estimate,
  toQuoteQuery,
  validate,
  type Currency,
  type EstimatorInput,
  type LocationId,
  type SiteType,
} from "@/lib/estimator";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { ArrowChip } from "@/components/ui/ArrowChip";

type T = Dictionary["estimatorPage"];

const CURRENCIES: Currency[] = ["XOF", "EUR", "USD"];
const LOCATION_IDS = Object.keys(LOCATIONS) as LocationId[];
const SITE_TYPES: SiteType[] = ["home", "business", "industrial"];
const DEFAULT_CURRENCY: Record<LocationId, Currency> = { ci: "XOF", sahel: "XOF", "south-eu": "EUR", "north-eu": "EUR" };

function Segmented<V extends string>({
  legend,
  value,
  options,
  onChange,
  name,
}: {
  legend: string;
  value: V;
  options: { value: V; label: string; hint?: string }[];
  onChange: (v: V) => void;
  name: string;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-medium text-ink">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="relative cursor-pointer rounded-[var(--radius-field)] border border-ink/12 px-4 py-2.5 text-sm text-ink transition-colors hover:border-ink/40 has-[:checked]:border-forest has-[:checked]:bg-forest has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-electric"
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="sr-only"
            />
            {o.label}
            {o.hint && <span className="block text-[0.7rem] opacity-60">{o.hint}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function NumberField({
  id,
  label,
  value,
  onChange,
  step,
  suffix,
  error,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (n: number) => void;
  step?: number;
  suffix?: string;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={0}
          step={step ?? "any"}
          value={Number.isFinite(value) ? value : ""}
          onChange={(e) => onChange(e.target.value === "" ? Number.NaN : Number(e.target.value))}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-err` : undefined}
          className="tabular min-h-12 w-full rounded-[var(--radius-field)] border border-ink/15 bg-white px-4 pr-16 text-lg text-ink outline-none focus:border-teal focus:ring-4 focus:ring-teal/15 aria-[invalid]:border-red-600"
        />
        {suffix && <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-sm text-ink-muted">{suffix}</span>}
      </div>
      {error && (
        <p id={`${id}-err`} className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function Estimator({ lang, t }: { lang: Locale; t: T }) {
  const uid = useId();
  const [input, setInput] = useState<EstimatorInput>(() => defaultInput("XOF", "ci"));
  const set = (patch: Partial<EstimatorInput>) => setInput((i) => ({ ...i, ...patch }));

  const error = validate(input);
  const result = useMemo(() => (error ? null : estimate(input)), [input, error]);

  const money = (n: number) =>
    new Intl.NumberFormat(lang, {
      style: "currency",
      currency: input.currency,
      maximumFractionDigits: input.currency === "XOF" ? 0 : n < 100 ? 2 : 0,
    }).format(n);
  const num = (n: number, d = 0) => n.toLocaleString(lang, { maximumFractionDigits: d, minimumFractionDigits: d });

  const changeCurrency = (c: Currency) => {
    const d = CURRENCY_DEFAULTS[c];
    set({ currency: c, tariff: d.tariff, costPerKwp: d.costPerKwp, amount: input.mode === "bill" ? d.bill : input.amount });
  };
  const changeLocation = (l: LocationId) => {
    const c = DEFAULT_CURRENCY[l];
    const d = CURRENCY_DEFAULTS[c];
    setInput((i) => ({
      ...i,
      location: l,
      yieldPerDay: LOCATIONS[l].yieldPerDay,
      currency: c,
      tariff: d.tariff,
      costPerKwp: d.costPerKwp,
      amount: i.mode === "bill" && c !== i.currency ? d.bill : i.amount,
    }));
  };
  const resetAssumptions = () => {
    const d = CURRENCY_DEFAULTS[input.currency];
    set({ tariff: d.tariff, costPerKwp: d.costPerKwp, yieldPerDay: LOCATIONS[input.location].yieldPerDay, co2Factor: DEFAULT_CO2_KG_PER_KWH });
  };

  const errMsg = (k: string) => (error === k ? t.errors[k as keyof T["errors"]] : undefined);
  const kwpUnit = lang === "fr" ? "kWc" : "kWp";

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-10">
      {/* Inputs */}
      <form
        className="space-y-8 rounded-[var(--radius-card)] border border-ink/8 bg-white p-6 sm:p-8"
        onSubmit={(e) => e.preventDefault()}
        aria-label={t.title}
      >
        <Segmented
          name={`${uid}-loc`}
          legend={t.location}
          value={input.location}
          onChange={changeLocation}
          options={LOCATION_IDS.map((l) => ({
            value: l,
            label: t.locations[l],
            hint: LOCATIONS[l].sourced ? t.sourced : t.assumed,
          }))}
        />

        <div className="grid gap-6 sm:grid-cols-2">
          <Segmented
            name={`${uid}-mode`}
            legend={t.mode}
            value={input.mode}
            onChange={(m) => set({ mode: m, amount: m === "bill" ? CURRENCY_DEFAULTS[input.currency].bill : 500 })}
            options={[
              { value: "bill", label: t.modeBill },
              { value: "kwh", label: t.modeKwh },
            ]}
          />
          <Segmented
            name={`${uid}-cur`}
            legend={t.currency}
            value={input.currency}
            onChange={changeCurrency}
            options={CURRENCIES.map((c) => ({ value: c, label: c }))}
          />
        </div>

        <NumberField
          id={`${uid}-amount`}
          label={input.mode === "bill" ? t.amountBill : t.amountKwh}
          value={input.amount}
          onChange={(n) => set({ amount: n })}
          suffix={input.mode === "bill" ? input.currency : "kWh"}
          error={errMsg("amount")}
        />

        <Segmented
          name={`${uid}-site`}
          legend={t.siteType}
          value={input.siteType}
          onChange={(s) => set({ siteType: s })}
          options={SITE_TYPES.map((s) => ({ value: s, label: t.siteTypes[s] }))}
        />

        <div>
          <div className="mb-3 flex items-center justify-between">
            <label htmlFor={`${uid}-cov`} className="text-sm font-medium text-ink">
              {t.coverage}
            </label>
            <output htmlFor={`${uid}-cov`} className="tabular text-sm font-semibold text-teal">
              {Math.round(input.coverage * 100)} %
            </output>
          </div>
          <input
            id={`${uid}-cov`}
            type="range"
            min={10}
            max={100}
            step={5}
            value={Math.round(input.coverage * 100)}
            onChange={(e) => set({ coverage: Number(e.target.value) / 100 })}
            className="range w-full"
          />
        </div>

        <details className="group rounded-[var(--radius-field)] border border-ink/10 p-5">
          <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-ink">
            {t.advanced}
            <span aria-hidden="true" className="transition-transform group-open:rotate-180">
              ▾
            </span>
          </summary>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <NumberField id={`${uid}-tariff`} label={t.tariff.replace("{c}", input.currency)} value={input.tariff} onChange={(n) => set({ tariff: n })} error={errMsg("tariff")} />
            <NumberField id={`${uid}-cost`} label={t.cost.replace("{c}", input.currency)} value={input.costPerKwp} onChange={(n) => set({ costPerKwp: n })} error={errMsg("cost")} />
            <NumberField id={`${uid}-yield`} label={t.yield} value={input.yieldPerDay} step={0.01} onChange={(n) => set({ yieldPerDay: n })} error={errMsg("yield")} />
            <NumberField id={`${uid}-co2`} label={t.co2} value={input.co2Factor} step={0.01} onChange={(n) => set({ co2Factor: n })} error={errMsg("co2")} />
          </div>
          <button type="button" onClick={resetAssumptions} className="mt-5 text-sm font-medium text-teal underline-offset-4 hover:underline">
            {t.reset}
          </button>
        </details>
      </form>

      {/* Results */}
      <section aria-labelledby={`${uid}-res`} className="lg:sticky lg:top-28 lg:self-start">
        <div className="relative isolate overflow-hidden rounded-[var(--radius-card)] bg-forest p-6 text-white sm:p-8">
          <div aria-hidden="true" className="absolute -top-24 -right-24 -z-10 h-64 w-64 rounded-full bg-lagoon/30 blur-3xl" />
          <h2 id={`${uid}-res`} className="t-label text-turquoise">
            {t.results}
          </h2>
          <div aria-live="polite" aria-atomic="true">
            {result ? (
              <>
                <p className="mt-6 text-sm text-white/60">{t.system}</p>
                <p className="tabular mt-1 text-[clamp(2.8rem,6vw,4rem)] leading-none font-semibold tracking-tight">
                  {num(result.systemKwp, result.systemKwp < 100 ? 1 : 0)}
                  <span className="ml-2 text-2xl font-medium text-turquoise">{kwpUnit}</span>
                </p>
                <p className="mt-2 text-sm text-white/60">
                  ≈ {Math.round(result.coverageAchieved * 100)} % {t.coverageAchieved}
                </p>
                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/10 pt-6">
                  <div>
                    <dt className="text-xs text-white/55">{t.savings}</dt>
                    <dd className="tabular mt-1 text-xl font-semibold">{money(result.annualSavings)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-white/55">{t.payback}</dt>
                    <dd className="tabular mt-1 text-xl font-semibold">
                      {result.paybackYears ? `${num(result.paybackYears.low, 1)}–${num(result.paybackYears.high, 1)}` : "—"}
                      <span className="ml-1 text-sm font-normal text-white/60">{t.years}</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-white/55">{t.production}</dt>
                    <dd className="tabular mt-1 text-xl font-semibold">
                      {num(result.annualProductionKwh)} <span className="text-sm font-normal text-white/60">kWh</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-white/55">{t.co2Avoided}</dt>
                    <dd className="tabular mt-1 text-xl font-semibold">
                      {num(result.co2TonnesPerYear, 1)} <span className="text-sm font-normal text-white/60">{t.tonnesYr}</span>
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-xs text-white/55">{t.cost2}</dt>
                    <dd className="tabular mt-1 text-xl font-semibold">{money(result.systemCost)}</dd>
                  </div>
                </dl>
              </>
            ) : (
              <p className="mt-6 text-white/70">{error ? t.errors[error as keyof T["errors"]] : ""}</p>
            )}
          </div>
          <p className="mt-8 rounded-[var(--radius-field)] bg-white/8 p-4 text-xs leading-relaxed text-white/70">{t.disclaimer}</p>
          {result && (
            <Link
              href={`/${lang}/contact/?${toQuoteQuery(input, result)}`}
              className="group mt-6 flex min-h-12 items-center justify-between gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-6 font-medium text-ink transition-colors hover:bg-mist"
            >
              {t.cta}
              <ArrowChip />
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
