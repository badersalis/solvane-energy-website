"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Photo } from "@/components/ui/Photo";

type Labels = { close: string; prev: string; next: string; of: string; open: string };

/** Image grid with an accessible lightbox (modal dialog, focus trap, Esc, arrow keys, swipe). */
export function Gallery({ images, alts, labels }: { images: string[]; alts: string[]; labels: Labels }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const touchX = useRef<number | null>(null);
  const total = images.length;

  const open = (i: number, el: HTMLButtonElement) => {
    triggerRef.current = el;
    setIndex(i);
  };
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + total) % total)), [total]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (index !== null && !dlg.open) dlg.showModal();
    if (index === null && dlg.open) {
      dlg.close();
      triggerRef.current?.focus();
    }
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  return (
    <>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((img, i) => (
          <li key={img + i} className={i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}>
            <button
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              aria-label={labels.open.replace("{n}", String(i + 1)).replace("{total}", String(total))}
              className="group block h-full w-full overflow-hidden rounded-[var(--radius-media)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric"
            >
              <Photo
                name={img}
                alt={alts[i] ?? ""}
                sizes={i === 0 ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 50vw"}
                className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label={index === null ? undefined : `${index + 1} ${labels.of} ${total}`}
        className="m-0 h-full max-h-none w-full max-w-none bg-abyss/95 p-0 text-white backdrop:bg-abyss/80"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {index !== null && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between p-4 sm:p-6">
              <p className="tabular text-sm text-white/70" aria-live="polite">
                {index + 1} {labels.of} {total}
              </p>
              <button
                type="button"
                onClick={close}
                autoFocus
                className="glass grid h-11 w-11 place-items-center rounded-full"
                aria-label={labels.close}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-20">
              <Photo
                name={images[index]}
                alt={alts[index] ?? ""}
                sizes="100vw"
                priority
                className="max-h-full w-auto max-w-full rounded-[var(--radius-media)] object-contain"
              />
              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label={labels.prev}
                    className="glass absolute top-1/2 left-3 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full sm:left-6"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                      <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label={labels.next}
                    className="glass absolute top-1/2 right-3 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full sm:right-6"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
                    </svg>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
