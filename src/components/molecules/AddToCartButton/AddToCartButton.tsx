"use client";

import type { ComponentProps } from "react";

import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";

type AddToCartButtonProps = Omit<ComponentProps<typeof Button>, "onClick" | "asChild"> & {
  productId: string;
  /** Open the cart sheet after adding. */
  openCart?: boolean;
};

/** A button that adds one of a product. Lets server-rendered sections offer "add" without becoming client components. */
export function AddToCartButton({ productId, openCart = false, ...props }: AddToCartButtonProps) {
  const cart = useCart();

  return (
    <Button
      {...props}
      onClick={() => {
        cart.add(productId);
        if (openCart) cart.setOpen(true);
      }}
    />
  );
}
