import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, CtaBand, PageHero } from "@/components/ui/Bits";
import { ImpactStats } from "@/components/home/HomeSections";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).aboutPage;
  return pageMeta(lang, "/about/", t.metaTitle, t.intro);
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const a = t.aboutPage;

  return (
    <>
      <PageHero
        label={a.label}
        title={a.title}
        intro={a.intro}
        image="wind-green"
        breadcrumbs={<Breadcrumbs label={t.common.breadcrumb} items={[{ href: `/${lang}/`, name: t.common.home }, { name: a.label }]} />}
      />
      <section className="bg-white py-[clamp(4rem,9vw,7rem)]">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="t-h2 text-ink">{a.valuesTitle}</h2>
            <ul className="mt-10 space-y-8">
              {a.values.map((v, i) => (
                <li key={v.title} className="flex gap-5">
                  <span className="tabular mt-1 text-sm font-medium text-lagoon">0{i + 1}</span>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-ink">{v.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-muted">{v.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="overflow-hidden rounded-[var(--radius-card)]">
            <Photo name="install-2" alt="" sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/5] w-full object-cover sm:aspect-[4/3] lg:aspect-[4/5]" />
          </Reveal>
        </div>
      </section>
      <ImpactStats lang={lang} t={t.stats} note={t.hero.impact.note} />
      <section className="bg-mist py-[clamp(4rem,9vw,7rem)]">
        <Reveal className="mx-auto max-w-[860px] px-5 text-center sm:px-8">
          <p className="t-label text-teal">{a.conceptTitle}</p>
          <p className="mt-6 text-[clamp(1.25rem,2.2vw,1.6rem)] leading-snug text-ink">{a.conceptText}</p>
          <a
            href="https://www.behance.net/theawesomebss"
            target="_blank"
            rel="noopener"
            className="mt-8 inline-flex min-h-12 items-center rounded-full border border-ink/15 px-6 font-medium text-ink hover:border-ink/40"
          >
            {a.conceptCta}
          </a>
        </Reveal>
      </section>
      <CtaBand
        title={t.cta.title}
        text={t.cta.text}
        primary={{ href: `/${lang}/contact/`, label: t.common.getQuote }}
        secondary={{ href: `/${lang}/estimator/`, label: t.common.estimate }}
      />
    </>
  );
}
