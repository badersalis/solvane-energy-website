import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";

export function Footer({ lang, t }: { lang: Locale; t: Dictionary["footer"] }) {
  return (
    <footer className="bg-abyss text-white">
      <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
          <Logo />
          <p className="max-w-[46ch] text-sm leading-relaxed text-white/70" data-testid="disclaimer">
            {t.disclaimer}
          </p>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {t.credit} ·{" "}
            <a
              href="https://www.behance.net/theawesomebss"
              className="text-turquoise underline underline-offset-4 hover:text-white"
              rel="noopener"
              target="_blank"
            >
              {t.portfolio}
            </a>
          </p>
          <Link href={`/${lang}/privacy/`} className="hover:text-white">
            {t.privacy}
          </Link>
        </div>
      </div>
    </footer>
  );
}
