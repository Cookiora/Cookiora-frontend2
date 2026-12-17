"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import { getProduct, type Product } from "@/lib/menu";

import * as store from "./cart-store";

export type CartEntry = { product: Product; qty: number };

type CartContextValue = {
  /** False during server render and hydration, before the saved cart is read. */
  ready: boolean;
  entries: CartEntry[];
  count: number;
  qtyOf: (id: string) => number;
  add: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const noopSubscribe = () => () => {};
const isClient = () => true;
const isServer = () => false;

export function CartProvider({ children }: { children: ReactNode }) {
  const quantities = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  const ready = useSyncExternalStore(noopSubscribe, isClient, isServer);
  const [open, setOpen] = useState(false);

  const value = useMemo<CartContextValue>(() => {
    const entries: CartEntry[] = [];
    for (const [id, qty] of Object.entries(quantities)) {
      const product = getProduct(id);
      if (product) entries.push({ product, qty });
    }
    return {
      ready,
      entries,
      count: entries.reduce((sum, e) => sum + e.qty, 0),
      qtyOf: (id) => quantities[id] ?? 0,
      add: store.add,
      setQty: store.setQty,
      clear: store.clear,
      open,
      setOpen,
    };
  }, [ready, quantities, open]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
