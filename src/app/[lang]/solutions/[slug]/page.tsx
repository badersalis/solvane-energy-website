import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { getSolution, solutions } from "@/content/solutions";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, ButtonLink, CtaBand, Faq, PageHero } from "@/components/ui/Bits";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => solutions.map((s) => ({ lang, slug: s.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/solutions/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const s = getSolution(slug);
  if (!hasLocale(lang) || !s) return {};
  return pageMeta(lang, `/solutions/${slug}/`, s.title[lang], s.short[lang]);
}

export default async function SolutionPage({ params }: PageProps<"/[lang]/solutions/[slug]">) {
  const { lang, slug } = await params;
  const s = getSolution(slug);
  if (!hasLocale(lang) || !s) notFound();
  const t = getDictionary(lang);
  const p = t.solutionsPage;
  const related = s.related.map((r) => projects.find((x) => x.slug === r)).filter((x) => !!x);

  return (
    <>
      <PageHero
        label={p.label}
        title={s.title[lang]}
        intro={s.intro[lang]}
        image={s.image}
        breadcrumbs={
          <Breadcrumbs
            label={t.common.breadcrumb}
            items={[{ href: `/${lang}/`, name: t.common.home }, { href: `/${lang}/solutions/`, name: p.label }, { name: s.title[lang] }]}
          />
        }
      >
        <dl className="fade-up mt-10 flex flex-wrap gap-3" style={{ ["--d" as string]: 240 }}>
          <div className="glass rounded-full px-5 py-2.5 text-sm">
            <dt className="sr-only">{p.who}</dt>
            <dd>{s.who[lang]}</dd>
          </div>
          <div className="glass rounded-full px-5 py-2.5 text-sm">
            <dt className="inline text-white/60">{p.size}: </dt>
            <dd className="tabular inline font-medium">{s.sizeRange[lang]}</dd>
          </div>
        </dl>
        <div className="fade-up mt-8 flex flex-wrap gap-3" style={{ ["--d" as string]: 300 }}>
          <ButtonLink href={`/${lang}/contact/?solution=${s.slug}`}>{t.common.getQuote}</ButtonLink>
          <ButtonLink href={`/${lang}/estimator/`} variant="glass" chip={false}>
            {t.common.estimate}
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-white py-[clamp(4rem,9vw,7rem)]">
        <div className="mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="t-label text-teal">{p.includes}</h2>
            <ul className="mt-6 divide-y divide-ink/8 border-y border-ink/8">
              {s.includes[lang].map((it) => (
                <li key={it} className="flex items-center gap-4 py-4 text-lg text-ink">
                  <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal/10 text-sm text-teal">
                    ✓
                  </span>
                  {it}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="t-label text-teal">{p.process}</h2>
            <ol className="mt-6 space-y-3">
              {s.steps[lang].map((it, i) => (
                <li key={it} className="flex items-center gap-5 rounded-[var(--radius-field)] bg-mist p-5">
                  <span className="tabular grid h-10 w-10 shrink-0 place-items-center rounded-full bg-forest text-sm font-semibold text-turquoise">
                    0{i + 1}
                  </span>
                  <span className="text-lg text-ink">{it}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-mist py-[clamp(4rem,9vw,7rem)]">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <h2 className="t-h2 text-ink">{p.related}</h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Reveal as="li" key={r.slug}>
                  <ProjectCard project={r} lang={lang} categoryLabel={t.projectsPage.filters[r.category]} illustrative={t.common.illustrative} />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-white py-[clamp(4rem,9vw,7rem)]">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_2fr]">
          <h2 className="t-h2 text-ink">{p.faq}</h2>
          <Faq items={s.faq.map((f) => ({ q: f.q[lang], a: f.a[lang] }))} />
        </div>
      </section>

      <CtaBand
        title={p.ctaTitle}
        text={p.ctaText}
        primary={{ href: `/${lang}/contact/?solution=${s.slug}`, label: t.common.getQuote }}
        secondary={{ href: `/${lang}/estimator/`, label: t.common.estimate }}
      />
    </>
  );
}
