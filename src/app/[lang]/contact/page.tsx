import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { solutions } from "@/content/solutions";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, PageHero } from "@/components/ui/Bits";
import { QuoteForm } from "@/components/contact/QuoteForm";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).contactPage;
  return pageMeta(lang, "/contact/", t.metaTitle, t.intro);
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const c = t.contactPage;
  const solutionNames = Object.fromEntries(solutions.map((s) => [s.slug, s.title[lang]]));

  return (
    <>
      <PageHero
        label={c.label}
        title={c.title}
        intro={c.intro}
        image="wind-field"
        breadcrumbs={<Breadcrumbs label={t.common.breadcrumb} items={[{ href: `/${lang}/`, name: t.common.home }, { name: c.label }]} />}
      />
      <section className="bg-mist py-[clamp(3rem,7vw,6rem)]">
        <div className="mx-auto grid max-w-[1320px] gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <QuoteForm t={c} solutionNames={solutionNames} />
          <aside className="h-fit rounded-[var(--radius-card)] bg-forest p-7 text-white lg:sticky lg:top-28">
            <h2 className="text-xl font-semibold tracking-tight">{c.asideTitle}</h2>
            <ul className="mt-6 space-y-3 text-white/80">
              {c.asideItems.map((it) => (
                <li key={it} className="tabular">
                  {it}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-white/50">{c.asideNote}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
