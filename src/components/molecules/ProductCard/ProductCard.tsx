"use client";

import { Plus } from "lucide-react";

import { ProductImage, QtyStepper } from "@/components/atoms";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/menu";
import { formatLkr } from "@/lib/pricing";

export function ProductCard({ product }: { product: Product }) {
  const cart = useCart();
  const qty = cart.qtyOf(product.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
      <ProductImage
        src={product.image}
        alt={product.name}
        sizes="(min-width: 1024px) 270px, (min-width: 768px) 33vw, 50vw"
        className="aspect-square"
        imageClassName="transition-transform duration-500 group-hover:scale-105"
      />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold leading-snug">{product.name}</h3>
          {product.blurb ? (
            <p className="mt-1 text-sm text-muted-foreground">{product.blurb}</p>
          ) : null}
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">
            {formatLkr(product.price)}
          </span>
          {qty > 0 ? (
            <QtyStepper
              name={product.name}
              qty={qty}
              onChange={(next) => cart.setQty(product.id, next)}
            />
          ) : (
            <Button
              variant="candy"
              size="sm"
              className="h-9 px-4 text-sm"
              aria-label={`Add ${product.name} to cart`}
              onClick={() => cart.add(product.id)}
            >
              <Plus /> Add
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
