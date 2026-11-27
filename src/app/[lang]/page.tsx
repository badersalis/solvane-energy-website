import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/home/Hero";
import {
  EstimatorTeaser,
  FeaturedProjects,
  HowItWorks,
  ImpactStats,
  SolutionsGrid,
  Testimonials,
} from "@/components/home/HomeSections";
import { CtaBand } from "@/components/ui/Bits";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return { ...pageMeta(lang, "/", null, t.meta.description), title: t.meta.title };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <Hero lang={lang} t={t.hero} />
      <SolutionsGrid lang={lang} t={t} />
      <HowItWorks t={t.how} />
      <ImpactStats lang={lang} t={t.stats} note={t.hero.impact.note} />
      <FeaturedProjects lang={lang} t={t} />
      <EstimatorTeaser lang={lang} t={t} />
      <Testimonials t={t.testimonials} />
      <CtaBand
        title={t.cta.title}
        text={t.cta.text}
        primary={{ href: `/${lang}/contact/`, label: t.common.getQuote }}
        secondary={{ href: `/${lang}/estimator/`, label: t.common.estimate }}
      />
    </>
  );
}
