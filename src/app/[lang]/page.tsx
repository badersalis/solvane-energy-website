import { notFound } from "next/navigation";
import { Hero } from "@/components/home/Hero";
import { SolutionsTeaser } from "@/components/home/SolutionsTeaser";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <Hero lang={lang} t={t.hero} />
      <SolutionsTeaser t={t.teaser} />
    </>
  );
}
