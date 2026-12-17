"use client";

import { CreditCard, Lock, Store, Truck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { toast } from "sonner";

import { Bow } from "@/components/atoms";
import { CartLineItem, FulfilmentOption } from "@/components/molecules";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { placeOrder } from "@/lib/actions/orders";
import { useCart } from "@/lib/cart";
import { computeTotals, DELIVERY_FEE, formatLkr, type Fulfilment } from "@/lib/pricing";
import { ADDRESS_SHORT } from "@/lib/site";

const OPTIONS: { id: Fulfilment; label: string; detail: string; icon: typeof Truck }[] = [
  { id: "pickup", label: "Pickup", detail: `Free · ${ADDRESS_SHORT}`, icon: Store },
  {
    id: "delivery",
    label: "Delivery",
    detail: `${formatLkr(DELIVERY_FEE)} · within Colombo, in one day`,
    icon: Truck,
  },
];

const legendClass = "px-2 font-poster text-xl uppercase tracking-wide";
const panelClass = "rounded-3xl border border-border bg-card p-6";

export function CheckoutForm() {
  const cart = useCart();
  const router = useRouter();
  const [fulfilment, setFulfilment] = useState<Fulfilment>("pickup");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [placed, setPlaced] = useState(false);
  const [pending, startTransition] = useTransition();

  const lines = cart.entries.map((e) => ({ id: e.product.id, qty: e.qty }));
  const totals = computeTotals(lines, fulfilment);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (pending) return;
    startTransition(async () => {
      const result = await placeOrder({ items: lines, fulfilment, name, phone, address, notes });
      if (!result.ok) {
        toast.error(`We couldn't place your order: ${result.error}. Please check your details.`);
        return;
      }
      setPlaced(true);
      cart.clear();
      const search = new URLSearchParams({
        ref: result.orderRef,
        total: String(result.total),
        by: fulfilment,
      });
      router.push(`/order-confirmed?${search.toString()}`);
    });
  }

  // The saved cart is read after hydration; render nothing until then to avoid flashing "empty".
  if (!cart.ready) {
    return <div className="min-h-[60vh]" aria-busy="true" />;
  }

  if (cart.entries.length === 0 && !placed) {
    return (
      <section className="mx-auto flex max-w-md flex-col items-center gap-5 px-4 py-24 text-center">
        <Bow className="w-24 text-blush" />
        <h1 className="font-display text-5xl text-primary">Your box is empty</h1>
        <p className="text-muted-foreground">Add a few treats first, then come back to check out.</p>
        <Button asChild variant="candy" size="xl">
          <Link href="/menu">See the menu</Link>
        </Button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-5xl text-primary sm:text-6xl">Checkout</h1>
      <form onSubmit={onSubmit} className="mt-8 grid items-start gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-8">
          <fieldset className={panelClass}>
            <legend className={legendClass}>1. Pickup or delivery</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {OPTIONS.map((option) => (
                <FulfilmentOption
                  key={option.id}
                  name="fulfilment"
                  value={option.id}
                  label={option.label}
                  detail={option.detail}
                  icon={option.icon}
                  checked={fulfilment === option.id}
                  onSelect={() => setFulfilment(option.id)}
                />
              ))}
            </div>
          </fieldset>

          <fieldset className={`space-y-4 ${panelClass}`}>
            <legend className={legendClass}>2. Your details</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  required
                  minLength={2}
                  maxLength={80}
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone number</Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  minLength={7}
                  maxLength={20}
                  autoComplete="tel"
                  placeholder="07X XXX XXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>
            {fulfilment === "delivery" ? (
              <div className="space-y-1.5">
                <Label htmlFor="address">Delivery address (within Colombo)</Label>
                <Textarea
                  id="address"
                  required
                  minLength={5}
                  maxLength={300}
                  autoComplete="street-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
            ) : null}
            <div className="space-y-1.5">
              <Label htmlFor="notes">Notes (optional)</Label>
              <Textarea
                id="notes"
                maxLength={500}
                placeholder="Gift message, pickup time, anything we should know"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </fieldset>

          {/* Demo payment: these fields have no name and are never read or sent. */}
          <fieldset className={`space-y-4 ${panelClass}`}>
            <legend className={legendClass}>3. Payment</legend>
            <p className="flex items-start gap-2 rounded-2xl bg-secondary p-3 text-sm text-secondary-foreground">
              <Lock className="mt-0.5 size-4 shrink-0" />
              <span>
                Demo payment: no card is charged and card details are not saved. Type anything or
                leave it blank.
              </span>
            </p>
            <div className="space-y-1.5">
              <Label htmlFor="card">Card number</Label>
              <Input id="card" inputMode="numeric" placeholder="4242 4242 4242 4242" autoComplete="off" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="expiry">Expiry</Label>
                <Input id="expiry" placeholder="MM / YY" autoComplete="off" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cvc">CVC</Label>
                <Input id="cvc" inputMode="numeric" placeholder="123" autoComplete="off" />
              </div>
            </div>
          </fieldset>
        </div>

        <aside className="rounded-3xl bg-secondary p-6 lg:sticky lg:top-24">
          <h2 className="font-display text-3xl text-primary">Your box</h2>
          <ul className="mt-4 divide-y divide-border">
            {cart.entries.map(({ product, qty }) => (
              <CartLineItem
                key={product.id}
                product={product}
                qty={qty}
                variant="summary"
                onQtyChange={(next) => cart.setQty(product.id, next)}
              />
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd className="tabular-nums">{formatLkr(totals.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>{fulfilment === "delivery" ? "Delivery within Colombo" : "Pickup"}</dt>
              <dd className="tabular-nums">
                {totals.deliveryFee > 0 ? formatLkr(totals.deliveryFee) : "Free"}
              </dd>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-lg font-bold">
              <dt>Total</dt>
              <dd className="tabular-nums" data-testid="order-total">
                {formatLkr(totals.total)}
              </dd>
            </div>
          </dl>
          <Button
            type="submit"
            variant="candy"
            size="xl"
            className="mt-6 w-full"
            disabled={pending || placed}
          >
            <CreditCard />
            {pending || placed ? "Placing your order…" : `Pay ${formatLkr(totals.total)}`}
          </Button>
        </aside>
      </form>
    </section>
  );
}
