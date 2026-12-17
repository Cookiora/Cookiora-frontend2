"use server";

import { getProduct } from "@/lib/menu";
import { computeTotals } from "@/lib/pricing";
import { inquirySchema, orderSchema, type InquiryInput, type OrderInput } from "@/lib/schemas";

// Demo checkout: these actions validate and price the request on the server, but nothing is
// stored or sent anywhere. There is no database and no email, so there is no cached data to
// revalidate. The shop is public, so there is no signed-in user to check.

export type PlaceOrderResult =
  | { ok: true; orderRef: string; total: number }
  | { ok: false; error: string };

export async function placeOrder(input: OrderInput): Promise<PlaceOrderResult> {
  const parsed = orderSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid order" };
  }

  // Prices always come from the menu, never from the browser.
  const lines = parsed.data.items.flatMap((line) =>
    getProduct(line.id) ? [{ id: line.id, qty: line.qty }] : [],
  );
  if (lines.length === 0) return { ok: false, error: "Your box is empty" };

  const { total } = computeTotals(lines, parsed.data.fulfilment);
  const orderRef = `CK-${crypto.randomUUID().replaceAll("-", "").slice(0, 6).toUpperCase()}`;
  return { ok: true, orderRef, total };
}

export type SubmitInquiryResult = { ok: true } | { ok: false; error: string };

export async function submitInquiry(input: InquiryInput): Promise<SubmitInquiryResult> {
  const parsed = inquirySchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid enquiry" };
  }
  return { ok: true };
}
