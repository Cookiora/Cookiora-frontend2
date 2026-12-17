import { getProduct } from "./menu";

/** Flat delivery charge within Colombo, in LKR. */
export const DELIVERY_FEE = 400;

export const FULFILMENTS = ["pickup", "delivery"] as const;
export type Fulfilment = (typeof FULFILMENTS)[number];
export type CartLine = { id: string; qty: number };

export function formatLkr(amount: number): string {
  return `Rs. ${amount.toLocaleString("en-US")}`;
}

/** Totals from listed prices only; unknown items and non-positive quantities are ignored. */
export function computeTotals(lines: CartLine[], fulfilment: Fulfilment) {
  let subtotal = 0;
  for (const line of lines) {
    const product = getProduct(line.id);
    if (!product || line.qty <= 0) continue;
    subtotal += product.price * Math.floor(line.qty);
  }
  const deliveryFee = fulfilment === "delivery" && subtotal > 0 ? DELIVERY_FEE : 0;
  return { subtotal, deliveryFee, total: subtotal + deliveryFee };
}
