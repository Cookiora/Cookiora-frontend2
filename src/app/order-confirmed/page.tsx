import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { Bow, OrderDetails, OrderDetailsSkeleton } from "@/components";
import { Button } from "@/components/ui/button";

const DESCRIPTION = "Your Cookiora order has been placed.";

export const metadata: Metadata = {
  title: "Order placed",
  description: DESCRIPTION,
  openGraph: { title: "Order placed | Cookiora", description: DESCRIPTION, type: "website" },
  twitter: { card: "summary" },
  robots: { index: false },
};

export default function OrderConfirmedPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
      <div className="grid size-28 place-items-center rounded-full bg-primary shadow-candy">
        <Bow className="w-16" />
      </div>
      <h1 className="mt-8 font-display text-5xl text-primary sm:text-6xl">All tied up!</h1>
      <p className="mt-4 text-lg text-foreground/80">
        Thank you. Your order is in and this was a demo payment, so nothing was charged.
      </p>
      {/* The details come from the URL, which is request data: read it inside Suspense. */}
      <Suspense fallback={<OrderDetailsSkeleton />}>
        <OrderDetails searchParams={searchParams} />
      </Suspense>
      <Button asChild variant="soft" size="xl" className="mt-8">
        <Link href="/menu">Back to the menu</Link>
      </Button>
    </section>
  );
}
