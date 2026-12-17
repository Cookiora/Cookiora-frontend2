import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-display tracking-wide", className)} aria-label="Cookiora">
      CooKIóRA
    </span>
  );
}
