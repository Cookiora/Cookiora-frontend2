"use client";

import Link from "next/link";

import { Bow } from "@/components/atoms";
import { CartLineItem } from "@/components/molecules";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCart } from "@/lib/cart";
import { computeTotals, DELIVERY_FEE, formatLkr } from "@/lib/pricing";

export function CartSheet() {
  const cart = useCart();
  const { subtotal } = computeTotals(
    cart.entries.map((e) => ({ id: e.product.id, qty: e.qty })),
    "pickup",
  );
  const close = () => cart.setOpen(false);

  return (
    <Sheet open={cart.open} onOpenChange={cart.setOpen}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border bg-secondary px-6 py-5 text-left">
          <SheetTitle className="font-display text-3xl font-normal text-primary">Your box</SheetTitle>
          <SheetDescription>
            {cart.count === 0 ? "Nothing in here yet." : `${cart.count} treats ready to go.`}
          </SheetDescription>
        </SheetHeader>

        {cart.entries.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <Bow className="w-24 text-blush" />
            <p className="text-muted-foreground">Your box is empty. Go pick something sweet.</p>
            <Button asChild variant="candy" size="xl">
              <Link href="/menu" onClick={close}>
                See the menu
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {cart.entries.map(({ product, qty }) => (
                <CartLineItem
                  key={product.id}
                  product={product}
                  qty={qty}
                  onQtyChange={(next) => cart.setQty(product.id, next)}
                />
              ))}
            </ul>
            <div className="border-t border-border bg-card px-6 py-5">
              <div className="flex items-center justify-between text-lg font-semibold">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatLkr(subtotal)}</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Pickup is free. Delivery within Colombo is {formatLkr(DELIVERY_FEE)}.
              </p>
              <Button asChild variant="candy" size="xl" className="mt-4 w-full">
                <Link href="/checkout" onClick={close}>
                  Go to checkout
                </Link>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
