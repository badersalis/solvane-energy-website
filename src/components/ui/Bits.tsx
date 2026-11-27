import Link from "next/link";
import { ArrowChip } from "./ArrowChip";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

export function IllustrativeBadge({ label, tone = "light" }: { label: string; tone?: "light" | "dark" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem] font-medium tracking-wide uppercase ${
        tone === "dark" ? "bg-white/10 text-turquoise" : "bg-teal/10 text-teal"
      }`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}

export function SectionHeader({
  label,
  title,
  intro,
  tone = "light",
  id,
  children,
}: {
  label: string;
  title: string;
  intro?: string;
  tone?: "light" | "dark";
  id?: string;
  children?: React.ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <p className={`t-label ${dark ? "text-turquoise" : "text-teal"}`}>{label}</p>
        <h2 id={id} className={`t-h2 mt-5 max-w-[22ch] text-balance ${dark ? "text-white" : "text-ink"}`}>
          {title}
        </h2>
        {intro && (
          <p className={`mt-5 max-w-[56ch] text-lg leading-relaxed ${dark ? "text-white/70" : "text-ink-muted"}`}>
            {intro}
          </p>
        )}
      </div>
      {children}
    </Reveal>
  );
}

type Variant = "primary" | "glass" | "outline" | "dark";
const variants: Record<Variant, string> = {
  primary: "bg-white text-ink hover:bg-mist",
  glass: "glass text-white hover:bg-white/15",
  outline: "border border-ink/15 text-ink hover:border-ink/40",
  dark: "bg-forest text-white hover:bg-pine",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  chip = true,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  chip?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center gap-3 rounded-full py-1.5 pl-6 text-[0.95rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric ${
        chip ? "pr-1.5" : "pr-6"
      } ${variants[variant]} ${className}`}
    >
      {children}
      {chip && <ArrowChip />}
    </Link>
  );
}

export function Breadcrumbs({ label, items }: { label: string; items: { href?: string; name: string }[] }) {
  return (
    <nav aria-label={label} className="text-sm text-white/60">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={it.name} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {it.href ? (
              <Link href={it.href} className="hover:text-white">
                {it.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-white/90">
                {it.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Dark band at the top of inner pages; the header floats over it. */
export function PageHero({
  label,
  title,
  intro,
  image,
  breadcrumbs,
  children,
}: {
  label: string;
  title: string;
  intro?: string;
  image?: string;
  breadcrumbs?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-forest text-white">
      {image && (
        <div className="absolute inset-0 -z-10">
          <Photo name={image} alt="" priority className="h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-b from-forest/75 via-forest/55 to-forest" />
        </div>
      )}
      <div className="mx-auto max-w-[1320px] px-5 pt-32 pb-14 sm:px-8 md:pt-44 md:pb-24">
        {breadcrumbs}
        <p className="t-label fade-up mt-8 text-turquoise">{label}</p>
        <h1
          className="fade-up mt-5 max-w-[20ch] text-[clamp(2.4rem,5.2vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance"
          style={{ ["--d" as string]: 80 }}
        >
          {title}
        </h1>
        {intro && (
          <p className="fade-up mt-6 max-w-[58ch] text-lg leading-relaxed text-white/75" style={{ ["--d" as string]: 160 }}>
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

/** Closing call-to-action band shared by most pages. */
export function CtaBand({
  title,
  text,
  primary,
  secondary,
}: {
  title: string;
  text: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="bg-mist px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[var(--radius-card)] bg-forest px-6 py-20 text-white sm:px-12 md:py-28">
        <div className="absolute inset-0 -z-10">
          <Photo name="solar-aerial-rows" alt="" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(31,163,148,0.35),transparent_60%)]" />
        </div>
        <Reveal className="mx-auto max-w-[1240px]">
          <h2 className="t-h2 max-w-[16ch] text-balance">{title}</h2>
          <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-white/75">{text}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={primary.href}>{primary.label}</ButtonLink>
            {secondary && (
              <ButtonLink href={secondary.href} variant="glass" chip={false}>
                {secondary.label}
              </ButtonLink>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {items.map((it) => (
        <details key={it.q} className="group py-5">
          <summary className="flex cursor-pointer items-center justify-between gap-6 text-lg font-medium text-ink">
            {it.q}
            <span
              aria-hidden="true"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/15 transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-[64ch] leading-relaxed text-ink-muted">{it.a}</p>
        </details>
      ))}
    </div>
  );
}

export const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
