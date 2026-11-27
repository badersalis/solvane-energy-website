import Link from "next/link";
import type { Project } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import { ArrowChip } from "@/components/ui/ArrowChip";
import { Photo } from "@/components/ui/Photo";

export function ProjectCard({
  project,
  lang,
  categoryLabel,
  illustrative,
  large = false,
}: {
  project: Project;
  lang: Locale;
  categoryLabel: string;
  illustrative: string;
  large?: boolean;
}) {
  return (
    <Link
      href={`/${lang}/projects/${project.slug}/`}
      className="group relative isolate flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-forest text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric"
    >
      <div className={`relative overflow-hidden ${large ? "aspect-[4/3] lg:aspect-auto lg:min-h-[18rem] lg:flex-1" : "aspect-[4/3]"}`}>
        <Photo
          name={project.images[0]}
          alt=""
          sizes={large ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/10 to-transparent" />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="rounded-full bg-forest/70 px-3 py-1 text-xs font-medium backdrop-blur-md">{categoryLabel}</span>
        </div>
      </div>
      <div className={`flex flex-col gap-4 p-6 pt-2 ${large ? "" : "flex-1"}`}>
        <div className="flex items-center gap-3 text-sm text-white/60">
          <span>{project.location[lang]}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular">{project.year}</span>
        </div>
        <h3 className={`font-semibold tracking-tight text-balance ${large ? "text-2xl md:text-3xl" : "text-xl"}`}>
          {project.title[lang]}
        </h3>
        <div className="mt-auto flex items-end justify-between gap-4 pt-2">
          <p className="text-sm">
            <span className="tabular block text-lg font-semibold text-turquoise">{project.capacity[lang]}</span>
            <span className="text-xs text-white/50">{illustrative}</span>
          </p>
          <ArrowChip />
        </div>
      </div>
    </Link>
  );
}
