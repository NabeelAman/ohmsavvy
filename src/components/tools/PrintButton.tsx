"use client";

export function PrintButton({ label = "Print this chart" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="print-hide inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium hover:border-accent hover:text-accent transition-colors"
    >
      <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M5 7V2.5h10V7M5 14.5H3V8.5a1.5 1.5 0 0 1 1.5-1.5h11A1.5 1.5 0 0 1 17 8.5v6h-2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="5" y="11.5" width="10" height="6" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      {label}
    </button>
  );
}
