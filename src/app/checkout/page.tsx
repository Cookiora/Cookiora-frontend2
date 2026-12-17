import type { Metadata } from "next";

import { CheckoutForm } from "@/components";

const DESCRIPTION = "Choose pickup or delivery within Colombo and place your Cookiora order.";

export const metadata: Metadata = {
  title: "Checkout",
  description: DESCRIPTION,
  openGraph: { title: "Checkout | Cookiora", description: DESCRIPTION, type: "website" },
  twitter: { card: "summary" },
  robots: { index: false },
};

export default function CheckoutPage() {
  return <CheckoutForm />;
}
