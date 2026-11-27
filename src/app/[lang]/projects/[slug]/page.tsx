import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { getSolution } from "@/content/solutions";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMeta } from "@/lib/seo";
import { ArrowChip } from "@/components/ui/ArrowChip";
import { Breadcrumbs, CtaBand, IllustrativeBadge, PageHero } from "@/components/ui/Bits";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Gallery } from "@/components/projects/Gallery";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!hasLocale(lang) || !p) return {};
  return pageMeta(lang, `/projects/${slug}/`, p.title[lang], p.summary[lang]);
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  const pr = getProject(slug);
  if (!hasLocale(lang) || !pr) notFound();
  const t = getDictionary(lang);
  const p = t.projectsPage;
  const sol = getSolution(pr.solution)!;
  const idx = projects.findIndex((x) => x.slug === pr.slug);
  const next = projects[(idx + 1) % projects.length];

  const facts = [
    { k: p.capacity, v: pr.capacity[lang], illustrative: true },
    { k: p.location, v: pr.location[lang] },
    { k: p.year, v: String(pr.year) },
    { k: p.solution, v: sol.title[lang], href: `/${lang}/solutions/${sol.slug}/` },
  ];

  return (
    <>
      <PageHero
        label={p.filters[pr.category]}
        title={pr.title[lang]}
        intro={pr.summary[lang]}
        image={pr.images[0]}
        breadcrumbs={
          <Breadcrumbs
            label={t.common.breadcrumb}
            items={[{ href: `/${lang}/`, name: t.common.home }, { href: `/${lang}/projects/`, name: p.label }, { name: pr.title[lang] }]}
          />
        }
      >
        <div className="fade-up mt-8" style={{ ["--d" as string]: 240 }}>
          <IllustrativeBadge label={t.common.illustrativeNote} tone="dark" />
        </div>
      </PageHero>

      <section className="bg-white">
        <dl className="mx-auto grid max-w-[1320px] grid-cols-2 gap-px border-b border-ink/8 bg-ink/8 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.k} className="bg-white px-5 py-8 sm:px-8">
              <dt className="text-sm text-ink-muted">{f.k}</dt>
              <dd className="tabular mt-2 text-lg font-semibold text-ink">
                {f.href ? (
                  <Link href={f.href} className="underline decoration-teal/40 underline-offset-4 hover:decoration-teal">
                    {f.v}
                  </Link>
                ) : (
                  f.v
                )}
                {f.illustrative && <span className="ml-2 align-middle text-xs font-normal text-teal">({t.common.illustrative})</span>}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-white py-[clamp(4rem,9vw,7rem)]">
        <div className="mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="t-label text-teal">{p.challenge}</h2>
            <p className="mt-5 text-[clamp(1.25rem,2vw,1.6rem)] leading-snug text-ink">{pr.challenge[lang]}</p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="t-label text-teal">{p.approach}</h2>
            <p className="mt-5 text-[clamp(1.25rem,2vw,1.6rem)] leading-snug text-ink">{pr.solutionText[lang]}</p>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-forest py-[clamp(4rem,9vw,7rem)] text-white">
        <div className="absolute inset-0 -z-10">
          <Photo name={pr.images[1] ?? pr.images[0]} alt="" className="h-full w-full object-cover opacity-20" />
        </div>
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="t-h2">{p.outcomes}</h2>
            <IllustrativeBadge label={t.common.illustrative} tone="dark" />
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {pr.outcomes[lang].map((o, i) => (
              <Reveal as="li" key={o} delay={i * 100} className="glass rounded-[var(--radius-card)] p-7">
                <span className="tabular text-sm text-turquoise">0{i + 1}</span>
                <p className="mt-6 text-xl leading-snug font-medium">{o}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-[clamp(4rem,9vw,7rem)]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <h2 className="t-h2 text-ink">{p.gallery}</h2>
          <div className="mt-10">
            <Gallery
              images={pr.images}
              alts={pr.images.map((_, i) => `${pr.title[lang]} (${i + 1}/${pr.images.length})`)}
              labels={{ ...p.lightbox, open: p.openImage }}
            />
          </div>
        </div>
      </section>

      <section className="bg-mist px-5 py-10 sm:px-8">
        <Link
          href={`/${lang}/projects/${next.slug}/`}
          className="group mx-auto flex max-w-[1320px] items-center justify-between gap-6 rounded-[var(--radius-card)] bg-white p-6 transition-shadow hover:shadow-[var(--shadow-float)] sm:p-8"
        >
          <span>
            <span className="t-label block text-teal">{p.next}</span>
            <span className="mt-3 block text-xl font-semibold tracking-tight text-ink sm:text-2xl">{next.title[lang]}</span>
          </span>
          <ArrowChip />
        </Link>
      </section>

      <CtaBand
        title={t.cta.title}
        text={t.cta.text}
        primary={{ href: `/${lang}/contact/?solution=${pr.solution}`, label: t.common.getQuote }}
        secondary={{ href: `/${lang}/estimator/`, label: t.common.estimate }}
      />
    </>
  );
}
