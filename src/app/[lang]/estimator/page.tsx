import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, PageHero } from "@/components/ui/Bits";
import { Estimator } from "@/components/estimator/Estimator";

export async function generateMetadata({ params }: PageProps<"/[lang]/estimator">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).estimatorPage;
  return pageMeta(lang, "/estimator/", t.metaTitle, t.intro);
}

export default async function EstimatorPage({ params }: PageProps<"/[lang]/estimator">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const e = t.estimatorPage;

  return (
    <>
      <PageHero
        label={e.label}
        title={e.title}
        intro={e.intro}
        image="solar-aerial-rows"
        breadcrumbs={<Breadcrumbs label={t.common.breadcrumb} items={[{ href: `/${lang}/`, name: t.common.home }, { name: e.label }]} />}
      />
      <section className="bg-mist py-[clamp(3rem,7vw,6rem)]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Estimator lang={lang} t={e} />
          <details className="group mt-10 rounded-[var(--radius-card)] border border-ink/8 bg-white p-6 sm:p-8">
            <summary className="flex cursor-pointer items-center justify-between text-lg font-medium text-ink">
              {e.method}
              <span aria-hidden="true" className="transition-transform group-open:rotate-180">
                ▾
              </span>
            </summary>
            <ul className="mt-6 list-disc space-y-2 pl-5 leading-relaxed text-ink-muted">
              {e.methodItems.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </details>
        </div>
      </section>
    </>
  );
}
