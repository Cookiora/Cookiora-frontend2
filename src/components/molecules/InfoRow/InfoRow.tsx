import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type InfoRowProps = {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
};

/** A card with a round icon, a bold title and a line of detail. */
export function InfoRow({ icon: Icon, title, children }: InfoRowProps) {
  return (
    <li className="flex gap-4 rounded-3xl border border-border bg-card p-5">
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-secondary text-primary">
        <Icon className="size-6" />
      </span>
      <div>
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{children}</p>
      </div>
    </li>
  );
}
