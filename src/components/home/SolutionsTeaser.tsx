import type { Dictionary } from "@/i18n/get-dictionary";

export function SolutionsTeaser({ t }: { t: Dictionary["teaser"] }) {
  return (
    <section className="bg-mist py-[clamp(5rem,12vw,10rem)]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <p className="t-label text-teal">{t.label}</p>
        <h2 className="t-h2 mt-5 max-w-[22ch] text-balance text-ink">{t.title}</h2>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item, i) => (
            <li
              key={item.title}
              className="group rounded-[var(--radius-card)] border border-ink/8 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-float)]"
            >
              <span className="tabular text-sm font-medium text-lagoon">0{i + 1}</span>
              <h3 className="mt-10 text-xl font-semibold tracking-tight text-ink">{item.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
