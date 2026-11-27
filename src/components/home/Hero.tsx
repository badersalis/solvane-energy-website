import Link from "next/link";
import { ArrowChip } from "@/components/ui/ArrowChip";
import { ParallaxMedia } from "./ParallaxMedia";
import { asset } from "@/lib/asset";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";

const set = (name: string, widths: number[], ext: string) =>
  widths.map((w) => `${asset(`/media/hero/${name}-${w}.${ext}`)} ${w}w`).join(", ");
const WIDE = [640, 1280, 1920, 2560];
const TALL = [720, 1080, 1440];
const MOBILE = "(max-width: 767px)";

export function Hero({ lang, t }: { lang: Locale; t: Dictionary["hero"] }) {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest text-white">
      {/* Media layer: portrait crop on phones, wide frame elsewhere */}
      <div
        className="hero-media absolute inset-x-0 top-0 -z-10 h-[100svh] md:bottom-0 md:h-auto"
        aria-hidden="true"
      >
        <ParallaxMedia>
          <picture>
            <source media={MOBILE} type="image/avif" srcSet={set("hero-portrait", TALL, "avif")} sizes="100vw" />
            <source media={MOBILE} type="image/webp" srcSet={set("hero-portrait", TALL, "webp")} sizes="100vw" />
            <source media={MOBILE} srcSet={set("hero-portrait", TALL, "jpg")} sizes="100vw" />
            <source type="image/avif" srcSet={set("hero", WIDE, "avif")} sizes="100vw" />
            <source type="image/webp" srcSet={set("hero", WIDE, "webp")} sizes="100vw" />
            <img
              src={asset("/media/hero/hero-1920.jpg")}
              srcSet={set("hero", WIDE, "jpg")}
              sizes="100vw"
              alt=""
              fetchPriority="high"
              decoding="async"
              className="h-[112%] w-full object-cover object-[50%_35%] md:object-[62%_center]"
            />
          </picture>
        </ParallaxMedia>
        {/* Teal grade + contrast scrim */}
        <div className="absolute inset-0 bg-[#0f5c55] opacity-[0.32] mix-blend-color" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(4_20_15/0.55)_0%,rgb(4_20_15/0.12)_36%,rgb(4_20_15/0.3)_62%,rgb(4_20_15/0.88)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_20%_55%,rgb(4_20_15/0.45),transparent_70%)]" />
        {/* Phones: blend the pinned photo into the forest background below it */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-forest md:hidden" />
      </div>

      <div className="mx-auto grid w-full max-w-[1400px] flex-1 content-end gap-12 px-5 pb-10 pt-32 sm:px-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:gap-16 lg:pb-14">
        {/* Copy */}
        <div className="max-w-[56rem]">
          <p className="t-label fade-up inline-flex items-center gap-3 text-turquoise" style={{ ["--d" as string]: 100 }}>
            <span className="h-px w-8 bg-turquoise/70" aria-hidden="true" />
            {t.eyebrow}
          </p>
          <h1 className="t-display mt-6 text-balance">
            {t.titleLines.map((line, i) => (
              <span key={line} className="reveal-line" style={{ ["--i" as string]: i }}>
                <span>{line}</span>
              </span>
            ))}
          </h1>
          <p
            className="fade-up mt-7 max-w-[36rem] text-[1.0625rem] leading-relaxed text-white/85 sm:text-lg"
            style={{ ["--d" as string]: 650 }}
          >
            {t.lede}
          </p>
          <div className="fade-up mt-9 flex flex-wrap items-center gap-3" style={{ ["--d" as string]: 800 }}>
            <Link
              href={`/${lang}/contact/`}
              className="group inline-flex items-center gap-4 rounded-full bg-white py-2 pl-6 pr-2 text-[0.95rem] font-semibold text-ink shadow-[var(--shadow-float)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              {t.primary}
              <ArrowChip />
            </Link>
            <Link
              href={`/${lang}/estimator/`}
              className="glass inline-flex h-[52px] items-center rounded-full px-6 text-[0.95rem] font-medium text-white transition-colors duration-200 hover:bg-white/20"
            >
              {t.secondary}
            </Link>
          </div>
        </div>

        {/* Floating glass cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <article className="glass fade-up rounded-[var(--radius-card)] p-6" style={{ ["--d" as string]: 950 }}>
            <div className="flex items-center justify-between gap-3">
              <h2 className="t-label text-white/75">{t.impact.label}</h2>
              <span className="rounded-full border border-white/25 px-2.5 py-1 text-[0.65rem] font-medium tracking-wide text-white/80">
                {t.impact.note}
              </span>
            </div>
            <p className="tabular mt-5 flex items-baseline gap-2">
              <span className="text-5xl font-semibold tracking-tight">{t.impact.value}</span>
              <span className="text-lg font-medium text-turquoise">{t.impact.unit}</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/80">{t.impact.text}</p>
          </article>

          <article className="glass fade-up rounded-[var(--radius-card)] p-6" style={{ ["--d" as string]: 1100 }}>
            <h2 className="t-label text-white/75">{t.steps.label}</h2>
            <ol className="mt-5 grid grid-cols-4 gap-2">
              {t.steps.items.map((s, i) => (
                <li key={s} className="flex flex-col gap-2">
                  <span className="relative flex items-center">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/90 text-[0.7rem] font-semibold text-ink">
                      {i + 1}
                    </span>
                    {i < t.steps.items.length - 1 && (
                      <span className="ml-1.5 h-px flex-1 bg-gradient-to-r from-electric to-turquoise/40" aria-hidden="true" />
                    )}
                  </span>
                  <span className="text-[0.8rem] font-medium text-white/90">{s}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm leading-relaxed text-white/80">{t.steps.text}</p>
          </article>
        </div>
      </div>

      <p className="sr-only">{t.scroll}</p>
    </section>
  );
}
