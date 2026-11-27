import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, type ProjectCategory } from "@/content/projects";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, CtaBand, IllustrativeBadge, PageHero } from "@/components/ui/Bits";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectFilter } from "@/components/projects/ProjectFilter";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).projectsPage;
  return pageMeta(lang, "/projects/", t.metaTitle, t.intro);
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const p = t.projectsPage;
  const cats: ProjectCategory[] = ["residential", "ci", "utility", "storage"];
  const counts = {
    all: projects.length,
    ...Object.fromEntries(cats.map((c) => [c, projects.filter((x) => x.category === c).length])),
  } as Record<"all" | ProjectCategory, number>;

  return (
    <>
      <PageHero
        label={p.label}
        title={p.title}
        intro={p.intro}
        image="solar-plant-desert"
        breadcrumbs={<Breadcrumbs label={t.common.breadcrumb} items={[{ href: `/${lang}/`, name: t.common.home }, { name: p.label }]} />}
      >
        <div className="fade-up mt-8" style={{ ["--d" as string]: 240 }}>
          <IllustrativeBadge label={t.common.illustrativeNote} tone="dark" />
        </div>
      </PageHero>
      <section className="bg-mist py-[clamp(3rem,7vw,6rem)]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <ProjectFilter label={p.filterLabel} filters={p.filters} counts={counts} countLabel={p.count} empty={p.empty}>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((pr) => (
                <li key={pr.slug} data-category={pr.category}>
                  <ProjectCard project={pr} lang={lang} categoryLabel={p.filters[pr.category]} illustrative={t.common.illustrative} />
                </li>
              ))}
            </ul>
          </ProjectFilter>
        </div>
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
