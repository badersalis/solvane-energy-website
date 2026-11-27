import { useId } from "react";

const VANE = "M3.5 23.5C10 15.5 18.5 11.5 29.5 9.5";

/** Solvane mark: a sun disc cut by one swept wind vane. */
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  const id = `m${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <defs>
        <mask id={id}>
          <rect width="32" height="32" fill="white" />
          <path d={VANE} stroke="black" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </mask>
      </defs>
      <circle cx="16" cy="16" r="12" fill="currentColor" mask={`url(#${id})`} />
      <path d={VANE} stroke="currentColor" strokeOpacity=".55" strokeWidth=".9" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-[1.05rem] font-semibold tracking-[0.14em]">SOLVANE</span>
        <span className="mt-1 text-[0.55rem] font-medium tracking-[0.42em] opacity-70">ENERGY</span>
      </span>
    </span>
  );
}
