"use client";

import { ProductImage } from "@/components/atoms";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/menu";
import { formatLkr } from "@/lib/pricing";

export function BoxCard({ product }: { product: Product }) {
  const cart = useCart();
  const qty = cart.qtyOf(product.id);

  return (
    <article className="overflow-hidden rounded-3xl bg-card text-card-foreground shadow-lg">
      <ProductImage
        src={product.image}
        alt={product.name}
        sizes="(min-width: 768px) 360px, 100vw"
        className="aspect-square"
      />
      <div className="p-5">
        <h3 className="font-display text-2xl text-primary">{product.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{product.blurb}</p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-lg font-bold">{formatLkr(product.price)}</span>
          <Button
            variant="coral"
            aria-label={`Add ${product.name} to cart`}
            onClick={() => {
              cart.add(product.id);
              cart.setOpen(true);
            }}
          >
            {qty > 0 ? `In your box (${qty})` : "Add to box"}
          </Button>
        </div>
      </div>
    </article>
  );
}
