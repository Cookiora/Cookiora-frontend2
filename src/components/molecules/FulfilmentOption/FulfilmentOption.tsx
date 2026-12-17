import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type FulfilmentOptionProps = {
  name: string;
  value: string;
  label: string;
  detail: string;
  icon: LucideIcon;
  checked: boolean;
  onSelect: () => void;
};

/** A card-style radio button for choosing pickup or delivery. */
export function FulfilmentOption({
  name,
  value,
  label,
  detail,
  icon: Icon,
  checked,
  onSelect,
}: FulfilmentOptionProps) {
  return (
    <label
      className={cn(
        "flex cursor-pointer gap-3 rounded-2xl border-2 p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
        checked ? "border-primary bg-secondary" : "border-border hover:border-blush",
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onSelect}
        className="sr-only"
      />
      <Icon className="mt-0.5 size-5 shrink-0 text-primary" />
      <span>
        <span className="block font-semibold">{label}</span>
        <span className="block text-sm text-muted-foreground">{detail}</span>
      </span>
    </label>
  );
}
