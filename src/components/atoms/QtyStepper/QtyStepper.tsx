"use client";

import { Minus, Plus } from "lucide-react";

import { cn } from "@/lib/utils";

type QtyStepperProps = {
  name: string;
  qty: number;
  onChange: (qty: number) => void;
  className?: string;
};

export function QtyStepper({ name, qty, onChange, className }: QtyStepperProps) {
  return (
    <div
      className={cn(
        "inline-flex h-9 items-center rounded-full bg-primary text-primary-foreground",
        className,
      )}
    >
      <button
        type="button"
        aria-label={`Remove one ${name}`}
        onClick={() => onChange(qty - 1)}
        className="grid size-9 cursor-pointer place-items-center rounded-full hover:bg-primary-deep"
      >
        <Minus className="size-4" />
      </button>
      <span className="min-w-6 text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button
        type="button"
        aria-label={`Add one ${name}`}
        onClick={() => onChange(qty + 1)}
        className="grid size-9 cursor-pointer place-items-center rounded-full hover:bg-primary-deep"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
