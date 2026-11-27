import Link from "next/link";
import { projects } from "@/content/projects";
import { solutions } from "@/content/solutions";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { defaultInput, estimate } from "@/lib/estimator";
import { ArrowChip } from "@/components/ui/ArrowChip";
import { ButtonLink, IllustrativeBadge, SectionHeader } from "@/components/ui/Bits";
import { CountUp } from "@/components/ui/CountUp";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";

const wrap = "mx-auto max-w-[1320px] px-5 sm:px-8";
const section = "py-[clamp(5rem,11vw,9rem)]";

export function SolutionsGrid({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <section className={`bg-mist ${section}`} aria-labelledby="solutions-h">
      <div className={wrap}>
        <SectionHeader id="solutions-h" label={t.teaser.label} title={t.teaser.title}>
          <ButtonLink href={`/${lang}/solutions/`} variant="outline">
            {t.common.allSolutions}
          </ButtonLink>
        </SectionHeader>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={i * 80}>
              <Link
                href={`/${lang}/solutions/${s.slug}/`}
                className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-ink/8 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-float)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Photo
                    name={s.image}
                    alt=""
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105"
                  />
                  <span className="tabular glass absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-medium text-white">
                    0{i + 1}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold tracking-tight text-ink">{s.title[lang]}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-muted">{s.short[lang]}</p>
                  <div className="mt-auto flex items-center justify-between pt-6">
                    <span className="tabular text-sm text-teal">{s.sizeRange[lang]}</span>
                    <ArrowChip />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HowItWorks({ t }: { t: Dictionary["how"] }) {
  return (
    <section className={`bg-white ${section}`} aria-labelledby="how-h">
      <div className={wrap}>
        <SectionHeader id="how-h" label={t.label} title={t.title} />
        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <span aria-hidden="true" className="absolute top-6 right-0 left-0 hidden h-px bg-gradient-to-r from-teal via-lagoon to-electric/40 md:block" />
          {t.items.map((it, i) => (
            <Reveal as="li" key={it.title} delay={i * 120} className="relative">
              <span className="tabular relative grid h-12 w-12 place-items-center rounded-full bg-forest text-sm font-semibold text-turquoise ring-8 ring-white">
                0{i + 1}
              </span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink">{it.title}</h3>
              <p className="mt-3 max-w-[32ch] leading-relaxed text-ink-muted">{it.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ImpactStats({ lang, t, note }: { lang: Locale; t: Dictionary["stats"]; note: string }) {
  return (
    <section className={`relative isolate overflow-hidden bg-abyss text-white ${section}`} aria-labelledby="stats-h">
      <div className="absolute inset-0 -z-10">
        <Photo name="wind-aerial" alt="" className="h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-abyss via-abyss/70 to-abyss" />
      </div>
      <div className={wrap}>
        <SectionHeader id="stats-h" label={t.label} title={t.title} tone="dark">
          <IllustrativeBadge label={note} tone="dark" />
        </SectionHeader>
        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] bg-white/10 lg:grid-cols-4">
          {t.items.map((s) => (
            <div key={s.text} className="flex flex-col-reverse gap-3 bg-abyss/80 p-6 backdrop-blur-sm sm:p-8">
              <dt className="text-sm leading-snug text-white/65">{s.text}</dt>
              <dd className="text-[clamp(2.2rem,5vw,3.75rem)] leading-none font-semibold tracking-tight">
                <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} locale={lang} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function FeaturedProjects({ lang, t }: { lang: Locale; t: Dictionary }) {
  const picks = ["thies-hybrid", "port-logistics-hub", "cocody-residence"]
    .map((s) => projects.find((p) => p.slug === s)!)
    .filter(Boolean);
  return (
    <section className={`bg-mist ${section}`} aria-labelledby="featured-h">
      <div className={wrap}>
        <SectionHeader id="featured-h" label={t.featured.label} title={t.featured.title}>
          <ButtonLink href={`/${lang}/projects/`} variant="outline">
            {t.common.allProjects}
          </ButtonLink>
        </SectionHeader>
        <ul className="mt-14 grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:grid-rows-2">
          {picks.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 100} className={i === 0 ? "lg:row-span-2" : ""}>
              <ProjectCard
                project={p}
                lang={lang}
                large={i === 0}
                categoryLabel={t.projectsPage.filters[p.category]}
                illustrative={t.common.illustrative}
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function EstimatorTeaser({ lang, t }: { lang: Locale; t: Dictionary }) {
  const e = t.estimatorTeaser;
  const r = estimate(defaultInput("XOF", "ci"));
  const money = new Intl.NumberFormat(lang, { style: "currency", currency: "XOF", maximumFractionDigits: 0 }).format(r.annualSavings);
  const num = (n: number, d = 1) => n.toLocaleString(lang, { maximumFractionDigits: d, minimumFractionDigits: d });
  return (
    <section className={`bg-white ${section}`} aria-labelledby="est-h">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
        <Reveal>
          <p className="t-label text-teal">{e.label}</p>
          <h2 id="est-h" className="t-h2 mt-5 max-w-[16ch] text-balance text-ink">
            {e.title}
          </h2>
          <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-ink-muted">{e.text}</p>
          <div className="mt-10">
            <ButtonLink href={`/${lang}/estimator/`} variant="dark">
              {e.cta}
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="relative isolate overflow-hidden rounded-[var(--radius-card)] bg-forest p-7 text-white sm:p-10">
            <div aria-hidden="true" className="absolute -right-20 -bottom-24 -z-10 h-72 w-72 rounded-full bg-lagoon/35 blur-3xl" />
            <div aria-hidden="true" className="absolute -top-16 -left-10 -z-10 h-48 w-48 rounded-full bg-electric/25 blur-3xl" />
            <p className="text-sm text-white/65">{e.sample}</p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6">
              <div>
                <dt className="text-xs text-white/55">{e.sampleSystem}</dt>
                <dd className="tabular mt-1 text-2xl font-semibold sm:text-3xl">
                  {num(r.systemKwp)}
                  <span className="ml-1 text-base text-turquoise">{lang === "fr" ? "kWc" : "kWp"}</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-white/55">{e.samplePayback}</dt>
                <dd className="tabular mt-1 text-2xl font-semibold sm:text-3xl">
                  {num(r.paybackYears!.low)}–{num(r.paybackYears!.high)}
                  <span className="ml-1 text-base text-white/60">{t.estimatorPage.years}</span>
                </dd>
              </div>
              <div className="col-span-2 border-t border-white/10 pt-6">
                <dt className="text-xs text-white/55">{e.sampleSavings}</dt>
                <dd className="tabular mt-1 text-4xl font-semibold tracking-tight sm:text-5xl">{money}</dd>
              </div>
            </dl>
            <div aria-hidden="true" className="mt-10 flex h-24 items-end gap-1.5">
              {[30, 42, 55, 68, 80, 92, 100, 96, 84, 70, 52, 36].map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-teal to-turquoise"
                  style={{ height: `${h}%`, opacity: 0.45 + h / 200 }}
                />
              ))}
            </div>
            <p className="mt-6 text-xs text-white/55">{t.estimatorPage.disclaimer}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Testimonials({ t }: { t: Dictionary["testimonials"] }) {
  return (
    <section className={`bg-mist ${section}`} aria-labelledby="voices-h">
      <div className={wrap}>
        <SectionHeader id="voices-h" label={t.label} title={t.title}>
          <IllustrativeBadge label={t.note} />
        </SectionHeader>
        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {t.items.map((it, i) => (
            <Reveal as="li" key={it.who} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-[var(--radius-card)] border border-ink/8 bg-white p-8">
                <span aria-hidden="true" className="text-5xl leading-none font-semibold text-lagoon">
                  “
                </span>
                <blockquote className="mt-4 text-lg leading-relaxed text-ink">{it.quote}</blockquote>
                <figcaption className="mt-auto pt-8 text-sm text-ink-muted">{it.who}</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
