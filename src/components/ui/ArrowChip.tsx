export function ArrowChip({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full bg-electric text-white transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:rotate-45 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4">
        <path
          d="M7 17L17 7M9 7h8v8"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
