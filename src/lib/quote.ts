/**
 * Quote request: validation, safe pre-fill parsing and the submission adapter.
 * v1 ships the DEMO adapter only (D-007): nothing leaves the browser.
 */

export const CUSTOMER_TYPES = ["home", "business", "industrial", "partner"] as const;
export type CustomerType = (typeof CUSTOMER_TYPES)[number];

export const SOLUTION_SLUGS = ["residential", "commercial-industrial", "solar-farms-hybrid", "storage"] as const;
export type SolutionSlug = (typeof SOLUTION_SLUGS)[number];

export type QuoteRequest = {
  name: string;
  email: string;
  phone: string;
  customerType: CustomerType | "";
  country: string;
  solution: SolutionSlug | "";
  monthlyKwh: string;
  systemKwp: string;
  message: string;
  consent: boolean;
  website: string; // honeypot: humans leave it empty
};

export type QuoteErrors = Partial<Record<"name" | "email" | "phone" | "customerType" | "country" | "consent", string>>;

export const emptyQuote = (): QuoteRequest => ({
  name: "",
  email: "",
  phone: "",
  customerType: "",
  country: "",
  solution: "",
  monthlyKwh: "",
  systemKwp: "",
  message: "",
  consent: false,
  website: "",
});

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\d\s.-]{6,20}$/;

/** Returns error codes per field (translated by the UI). */
export function validateQuote(q: QuoteRequest): QuoteErrors {
  const e: QuoteErrors = {};
  if (q.name.trim().length < 2) e.name = "required";
  if (!q.email.trim()) e.email = "required";
  else if (!EMAIL.test(q.email.trim())) e.email = "email";
  if (q.phone.trim() && !PHONE.test(q.phone.trim())) e.phone = "phone";
  if (!q.customerType) e.customerType = "required";
  if (!q.country.trim()) e.country = "required";
  if (!q.consent) e.consent = "consent";
  return e;
}

const clampNum = (v: string | null, max: number) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 && n <= max ? String(Math.round(n * 10) / 10) : "";
};
const SITE_TO_CUSTOMER: Record<string, CustomerType> = { home: "home", business: "business", industrial: "industrial" };

/** Pre-fill from the estimator or a solution page. Only whitelisted enums and bounded numbers are accepted. */
export function parsePrefill(params: URLSearchParams): Partial<QuoteRequest> {
  const out: Partial<QuoteRequest> = {};
  const type = params.get("type") ?? "";
  if ((CUSTOMER_TYPES as readonly string[]).includes(type)) out.customerType = type as CustomerType;
  else if (SITE_TO_CUSTOMER[type]) out.customerType = SITE_TO_CUSTOMER[type];
  const solution = params.get("solution") ?? "";
  if ((SOLUTION_SLUGS as readonly string[]).includes(solution)) out.solution = solution as SolutionSlug;
  const kwh = clampNum(params.get("kwh"), 10_000_000);
  if (kwh) out.monthlyKwh = kwh;
  const kwp = clampNum(params.get("kwp"), 1_000_000);
  if (kwp) out.systemKwp = kwp;
  return out;
}

export type SubmitResult = { ok: true; mode: "demo" } | { ok: false; error: string };

/** Demo adapter: simulates latency, sends nothing. Replace with a real backend later (see docs/architecture). */
export async function submitQuote(q: QuoteRequest, delayMs = 600): Promise<SubmitResult> {
  if (q.website) return { ok: true, mode: "demo" }; // silently drop bots
  await new Promise((r) => setTimeout(r, delayMs));
  return { ok: true, mode: "demo" };
}
