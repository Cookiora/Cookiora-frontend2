import { cn } from "@/lib/utils";

/** The ribbon bow printed on Cookiora's boxes. Its colour follows the text colour. */
export function Bow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 96" aria-hidden="true" className={cn("text-card", className)}>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M60 40C35 8 4 14 12 38c6 17 33 10 48 2" />
        <path d="M60 40C85 8 116 14 108 38c-6 17-33 10-48 2" />
        <path d="M55 46C48 62 40 74 28 86" />
        <path d="M65 46c7 16 15 28 27 40" />
      </g>
      <circle cx="60" cy="40" r="9" fill="currentColor" />
    </svg>
  );
}
