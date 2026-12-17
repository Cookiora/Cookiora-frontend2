"use client";

import { ShoppingBag } from "lucide-react";

import { useCart } from "@/lib/cart";

/** The round bag button in the header. Opens the cart sheet and shows the item count. */
export function CartButton() {
  const cart = useCart();

  return (
    <button
      type="button"
      onClick={() => cart.setOpen(true)}
      aria-label={`Open cart, ${cart.count} items`}
      className="relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-primary text-primary-foreground shadow-candy transition-all hover:translate-y-0.5 hover:shadow-none"
    >
      <ShoppingBag className="size-5" />
      {cart.count > 0 ? (
        <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-coral px-1 text-xs font-bold text-coral-foreground ring-2 ring-background">
          {cart.count}
        </span>
      ) : null}
    </button>
  );
}
