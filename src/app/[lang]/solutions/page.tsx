import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { solutions } from "@/content/solutions";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMeta } from "@/lib/seo";
import { ArrowChip } from "@/components/ui/ArrowChip";
import { Breadcrumbs, CtaBand, PageHero } from "@/components/ui/Bits";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

export async function generateMetadata({ params }: PageProps<"/[lang]/solutions">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).solutionsPage;
  return pageMeta(lang, "/solutions/", t.metaTitle, t.intro);
}

export default async function SolutionsPage({ params }: PageProps<"/[lang]/solutions">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const p = t.solutionsPage;

  return (
    <>
      <PageHero
        label={p.label}
        title={p.title}
        intro={p.intro}
        image="solar-aerial-blue"
        breadcrumbs={<Breadcrumbs label={t.common.breadcrumb} items={[{ href: `/${lang}/`, name: t.common.home }, { name: p.label }]} />}
      />
      <section className="bg-mist py-[clamp(4rem,9vw,7rem)]">
        <ul className="mx-auto grid max-w-[1320px] gap-6 px-5 sm:px-8">
          {solutions.map((s, i) => (
            <Reveal as="li" key={s.slug}>
              <Link
                href={`/${lang}/solutions/${s.slug}/`}
                className="group grid overflow-hidden rounded-[var(--radius-card)] bg-white transition-shadow hover:shadow-[var(--shadow-float)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric md:grid-cols-2"
              >
                <div className={`relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[22rem] ${i % 2 ? "md:order-2" : ""}`}>
                  <Photo
                    name={s.image}
                    alt=""
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col p-7 sm:p-10">
                  <span className="tabular text-sm font-medium text-lagoon">0{i + 1}</span>
                  <h2 className="mt-6 text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-semibold tracking-tight text-ink">{s.title[lang]}</h2>
                  <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-ink-muted">{s.short[lang]}</p>
                  <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-ink/8 pt-6 text-sm">
                    <div>
                      <dt className="text-ink-muted">{p.who}</dt>
                      <dd className="mt-1 font-medium text-ink">{s.who[lang]}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-muted">{p.size}</dt>
                      <dd className="tabular mt-1 font-medium text-ink">{s.sizeRange[lang]}</dd>
                    </div>
                  </dl>
                  <span className="mt-auto flex items-center gap-3 pt-8 font-medium text-ink">
                    {t.common.learnMore}
                    <ArrowChip />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
      <CtaBand
        title={p.ctaTitle}
        text={p.ctaText}
        primary={{ href: `/${lang}/estimator/`, label: t.common.estimate }}
        secondary={{ href: `/${lang}/contact/`, label: t.common.getQuote }}
      />
    </>
  );
}
