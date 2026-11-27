/**
 * Solar savings estimator: pure functions, no I/O.
 * Every default is either sourced or labelled as an assumption (see docs/requirements.md F4).
 */

export type Currency = "XOF" | "EUR" | "USD";
export type InputMode = "bill" | "kwh";
export type SiteType = "home" | "business" | "industrial";
export type LocationId = "ci" | "sahel" | "south-eu" | "north-eu";

export const LOCATIONS: Record<LocationId, { yieldPerDay: number; sourced: boolean }> = {
  // Côte d'Ivoire national average PV output, Scientific African (Mar 2026), via DOAJ.
  ci: { yieldPerDay: 4.58, sourced: true },
  // Assumptions, to verify with Global Solar Atlas.
  sahel: { yieldPerDay: 5.2, sourced: false },
  "south-eu": { yieldPerDay: 4.2, sourced: false },
  "north-eu": { yieldPerDay: 2.7, sourced: false },
};

export const CURRENCY_DEFAULTS: Record<Currency, { tariff: number; costPerKwp: number; bill: number }> = {
  XOF: { tariff: 90, costPerKwp: 550_000, bill: 60_000 },
  EUR: { tariff: 0.25, costPerKwp: 1_000, bill: 120 },
  USD: { tariff: 0.2, costPerKwp: 1_100, bill: 130 },
};

/** Larger systems cost less per kWp (assumption). */
export const SITE_COST_FACTOR: Record<SiteType, number> = { home: 1, business: 0.9, industrial: 0.8 };

export const DEFAULT_CO2_KG_PER_KWH = 0.45; // assumption
export const DEFAULT_COVERAGE = 0.7;
export const PAYBACK_SPREAD = 0.2; // ±20 % to show uncertainty

export type EstimatorInput = {
  location: LocationId;
  mode: InputMode;
  amount: number; // monthly bill (currency) or monthly consumption (kWh)
  currency: Currency;
  siteType: SiteType;
  coverage: number; // 0.1 – 1
  tariff: number; // currency per kWh
  costPerKwp: number; // currency per kWp
  co2Factor: number; // kg CO2 per kWh
  yieldPerDay: number; // kWh per kWp per day
};

export type EstimatorResult = {
  monthlyKwh: number;
  systemKwp: number;
  annualProductionKwh: number;
  annualSavings: number;
  systemCost: number;
  paybackYears: { low: number; high: number } | null;
  co2TonnesPerYear: number;
  coverageAchieved: number;
};

export function defaultInput(currency: Currency = "XOF", location: LocationId = "ci"): EstimatorInput {
  const c = CURRENCY_DEFAULTS[currency];
  return {
    location,
    mode: "bill",
    amount: c.bill,
    currency,
    siteType: "home",
    coverage: DEFAULT_COVERAGE,
    tariff: c.tariff,
    costPerKwp: c.costPerKwp,
    co2Factor: DEFAULT_CO2_KG_PER_KWH,
    yieldPerDay: LOCATIONS[location].yieldPerDay,
  };
}

/** Returns an error key when the input cannot produce a meaningful estimate. */
export function validate(input: EstimatorInput): string | null {
  if (!Number.isFinite(input.amount) || input.amount <= 0) return "amount";
  if (!Number.isFinite(input.tariff) || input.tariff <= 0) return "tariff";
  if (!Number.isFinite(input.costPerKwp) || input.costPerKwp <= 0) return "cost";
  if (!Number.isFinite(input.yieldPerDay) || input.yieldPerDay <= 0) return "yield";
  if (!Number.isFinite(input.co2Factor) || input.co2Factor < 0) return "co2";
  if (!(input.coverage > 0 && input.coverage <= 1)) return "coverage";
  return null;
}

const round = (n: number, step: number) => Math.round(n / step) * step;

export function estimate(input: EstimatorInput): EstimatorResult {
  const monthlyKwh = input.mode === "kwh" ? input.amount : input.amount / input.tariff;
  const annualKwh = monthlyKwh * 12;
  const annualYieldPerKwp = input.yieldPerDay * 365;

  const rawKwp = (annualKwh * input.coverage) / annualYieldPerKwp;
  const systemKwp = Math.max(1, round(rawKwp, rawKwp < 100 ? 0.1 : 1));

  const annualProductionKwh = systemKwp * annualYieldPerKwp;
  const selfUsedKwh = Math.min(annualProductionKwh, annualKwh); // no export credit assumed
  const annualSavings = selfUsedKwh * input.tariff;
  const systemCost = systemKwp * input.costPerKwp * SITE_COST_FACTOR[input.siteType];

  const payback = annualSavings > 0 ? systemCost / annualSavings : null;

  return {
    monthlyKwh,
    systemKwp,
    annualProductionKwh,
    annualSavings,
    systemCost,
    paybackYears: payback === null ? null : { low: payback * (1 - PAYBACK_SPREAD), high: payback * (1 + PAYBACK_SPREAD) },
    co2TonnesPerYear: (annualProductionKwh * input.co2Factor) / 1000,
    coverageAchieved: annualKwh > 0 ? Math.min(annualProductionKwh / annualKwh, 1) : 0,
  };
}

/** Query string handed to the quote form (estimator → contact). Numbers only, so nothing unsafe passes through. */
export function toQuoteQuery(input: EstimatorInput, result: EstimatorResult): string {
  const p = new URLSearchParams({
    type: input.siteType,
    location: input.location,
    kwh: String(Math.round(result.monthlyKwh)),
    kwp: result.systemKwp.toFixed(1),
  });
  return p.toString();
}
