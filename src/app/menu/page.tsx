import type { Metadata } from "next";

import { MenuCategoryNav, MenuCategorySection, MenuHero } from "@/components";
import { CATEGORIES } from "@/lib/menu";

const DESCRIPTION =
  "Cookiora's full menu with prices: loaded cookies, brownies, savoury bakes, frappes, mojitos, coffee, cake and gift boxes. Add to cart for pickup or delivery.";

export const metadata: Metadata = {
  title: "Menu",
  description: DESCRIPTION,
  openGraph: { title: "Menu | Cookiora", description: DESCRIPTION, type: "website" },
};

export default function MenuPage() {
  return (
    <>
      <MenuHero />
      <MenuCategoryNav categories={CATEGORIES} />
      <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6">
        {CATEGORIES.map((category) => (
          <MenuCategorySection key={category.id} category={category} />
        ))}
      </div>
    </>
  );
}
