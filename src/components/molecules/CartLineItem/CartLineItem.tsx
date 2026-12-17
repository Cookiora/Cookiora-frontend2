"use client";

import { Trash2 } from "lucide-react";

import { ProductImage, QtyStepper } from "@/components/atoms";
import type { Product } from "@/lib/menu";
import { formatLkr } from "@/lib/pricing";
import { cn } from "@/lib/utils";

type CartLineItemProps = {
  product: Product;
  qty: number;
  onQtyChange: (qty: number) => void;
  /** "sheet" is the roomy row in the cart drawer, with a remove button; "summary" is the compact checkout row. */
  variant?: "sheet" | "summary";
};

export function CartLineItem({ product, qty, onQtyChange, variant = "sheet" }: CartLineItemProps) {
  const roomy = variant === "sheet";

  return (
    <li className={cn("grid grid-cols-[auto_minmax(0,1fr)]", roomy ? "gap-4 py-4" : "gap-3 py-3")}>
      <ProductImage
        src={product.image}
        alt=""
        sizes={roomy ? "72px" : "56px"}
        className={roomy ? "size-18 rounded-2xl" : "size-14 rounded-xl"}
      />
      <div className="min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className={cn("truncate font-semibold", !roomy && "text-sm")}>{product.name}</p>
          {roomy ? (
            <button
              type="button"
              aria-label={`Remove ${product.name} from cart`}
              onClick={() => onQtyChange(0)}
              className="shrink-0 cursor-pointer text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="size-4" />
            </button>
          ) : null}
        </div>
        <div className={cn("flex items-center justify-between gap-2", roomy ? "mt-2" : "mt-1")}>
          <QtyStepper
            name={product.name}
            qty={qty}
            onChange={onQtyChange}
            className={roomy ? undefined : "h-8"}
          />
          <span className={cn("font-semibold tabular-nums", !roomy && "text-sm")}>
            {formatLkr(product.price * qty)}
          </span>
        </div>
      </div>
    </li>
  );
}
