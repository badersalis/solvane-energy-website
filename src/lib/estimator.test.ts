import { describe, expect, it } from "vitest";
import { defaultInput, estimate, toQuoteQuery, validate, LOCATIONS } from "./estimator";

describe("estimate", () => {
  it("sizes a home system from a monthly bill (XOF, Côte d'Ivoire)", () => {
    const input = defaultInput("XOF", "ci"); // 60,000 XOF at 90 XOF/kWh
    const r = estimate(input);
    expect(r.monthlyKwh).toBeCloseTo(666.67, 1);
    // 8000 kWh/yr × 70 % / (4.58 × 365) = 3.35 kWp → rounded to 3.3 or 3.4
    expect(r.systemKwp).toBeGreaterThan(3.2);
    expect(r.systemKwp).toBeLessThan(3.5);
    expect(r.annualProductionKwh).toBeCloseTo(r.systemKwp * 4.58 * 365, 3);
    expect(r.coverageAchieved).toBeGreaterThan(0.65);
    expect(r.coverageAchieved).toBeLessThanOrEqual(1);
  });

  it("uses kWh input directly when mode is kwh", () => {
    const r = estimate({ ...defaultInput("EUR", "south-eu"), mode: "kwh", amount: 400 });
    expect(r.monthlyKwh).toBe(400);
  });

  it("never credits more savings than the site consumes", () => {
    const input = { ...defaultInput("EUR"), coverage: 1, mode: "kwh" as const, amount: 10 };
    const r = estimate(input); // minimum 1 kWp oversizes a tiny load
    expect(r.annualSavings).toBeCloseTo(10 * 12 * input.tariff, 6);
    expect(r.coverageAchieved).toBe(1);
  });

  it("gives a payback range around the point estimate", () => {
    const r = estimate(defaultInput("USD"));
    expect(r.paybackYears).not.toBeNull();
    const mid = r.systemCost / r.annualSavings;
    expect(r.paybackYears!.low).toBeCloseTo(mid * 0.8, 6);
    expect(r.paybackYears!.high).toBeCloseTo(mid * 1.2, 6);
  });

  it("applies lower cost per kWp to industrial sites", () => {
    const home = estimate({ ...defaultInput("EUR"), siteType: "home" });
    const ind = estimate({ ...defaultInput("EUR"), siteType: "industrial" });
    expect(ind.systemCost).toBeCloseTo(home.systemCost * 0.8, 6);
  });

  it("computes CO2 avoided in tonnes", () => {
    const input = defaultInput("EUR");
    const r = estimate(input);
    expect(r.co2TonnesPerYear).toBeCloseTo((r.annualProductionKwh * 0.45) / 1000, 6);
  });

  it("only the Côte d'Ivoire preset is marked as sourced", () => {
    expect(LOCATIONS.ci.sourced).toBe(true);
    expect(Object.values(LOCATIONS).filter((l) => l.sourced)).toHaveLength(1);
  });
});

describe("validate", () => {
  it("accepts defaults", () => expect(validate(defaultInput())).toBeNull());
  it.each([
    ["amount", { amount: 0 }],
    ["amount", { amount: Number.NaN }],
    ["tariff", { tariff: -1 }],
    ["cost", { costPerKwp: 0 }],
    ["yield", { yieldPerDay: 0 }],
    ["coverage", { coverage: 1.5 }],
  ])("rejects bad %s", (key, patch) => {
    expect(validate({ ...defaultInput(), ...patch })).toBe(key);
  });
});

describe("toQuoteQuery", () => {
  it("passes only numbers and enums", () => {
    const input = defaultInput();
    const q = new URLSearchParams(toQuoteQuery(input, estimate(input)));
    expect(q.get("type")).toBe("home");
    expect(q.get("location")).toBe("ci");
    expect(Number(q.get("kwh"))).toBeGreaterThan(0);
    expect(Number(q.get("kwp"))).toBeGreaterThan(0);
  });
});
