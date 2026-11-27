import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, PageHero } from "@/components/ui/Bits";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).privacyPage;
  return pageMeta(lang, "/privacy/", t.metaTitle, t.sections[1].p[0]);
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const p = t.privacyPage;

  return (
    <>
      <PageHero
        label={t.footer.privacy}
        title={p.title}
        intro={p.updated}
        breadcrumbs={<Breadcrumbs label={t.common.breadcrumb} items={[{ href: `/${lang}/`, name: t.common.home }, { name: p.title }]} />}
      />
      <article className="bg-white py-[clamp(3rem,7vw,6rem)]">
        <div className="mx-auto max-w-[760px] space-y-12 px-5 sm:px-8">
          {p.sections.map((s) => (
            <section key={s.h}>
              <h2 className="text-2xl font-semibold tracking-tight text-ink">{s.h}</h2>
              {s.p.map((para) => (
                <p key={para} className="mt-4 text-lg leading-relaxed text-ink-muted">
                  {para}
                </p>
              ))}
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
