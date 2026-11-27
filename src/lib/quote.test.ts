import { describe, expect, it, vi } from "vitest";
import { emptyQuote, parsePrefill, submitQuote, validateQuote } from "./quote";

const valid = () => ({
  ...emptyQuote(),
  name: "Awa Koné",
  email: "awa@example.com",
  customerType: "home" as const,
  country: "Côte d'Ivoire",
  consent: true,
});

describe("validateQuote", () => {
  it("accepts a complete request", () => expect(validateQuote(valid())).toEqual({}));

  it("flags every required field on an empty form", () => {
    expect(validateQuote(emptyQuote())).toEqual({
      name: "required",
      email: "required",
      customerType: "required",
      country: "required",
      consent: "consent",
    });
  });

  it("checks email and optional phone formats", () => {
    expect(validateQuote({ ...valid(), email: "nope" }).email).toBe("email");
    expect(validateQuote({ ...valid(), phone: "abc" }).phone).toBe("phone");
    expect(validateQuote({ ...valid(), phone: "+225 07 00 00 00 00" }).phone).toBeUndefined();
  });
});

describe("parsePrefill", () => {
  it("maps estimator params", () => {
    const p = parsePrefill(new URLSearchParams("type=industrial&location=ci&kwh=12000&kwp=85.3"));
    expect(p).toEqual({ customerType: "industrial", monthlyKwh: "12000", systemKwp: "85.3" });
  });

  it("accepts a whitelisted solution", () => {
    expect(parsePrefill(new URLSearchParams("solution=storage")).solution).toBe("storage");
  });

  it("drops anything unexpected, including script payloads", () => {
    const p = parsePrefill(
      new URLSearchParams("type=<script>alert(1)</script>&solution=hack&kwh=-5&kwp=1e99&name=<img onerror=x>"),
    );
    expect(p).toEqual({});
  });
});

describe("submitQuote (demo adapter)", () => {
  it("resolves ok in demo mode without any network call", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    await expect(submitQuote(valid(), 0)).resolves.toEqual({ ok: true, mode: "demo" });
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });
});
