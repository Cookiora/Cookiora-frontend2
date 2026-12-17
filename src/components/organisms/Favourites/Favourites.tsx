import Link from "next/link";

import { SectionHeading } from "@/components/atoms";
import { ProductCard } from "@/components/molecules";
import { Button } from "@/components/ui/button";
import { getProduct } from "@/lib/menu";

const FAVOURITE_IDS = ["og-cookie", "pistachio-royale", "brownie-ganache", "frappe-red-velvet"];
const FAVOURITES = FAVOURITE_IDS.flatMap((id) => {
  const product = getProduct(id);
  return product ? [product] : [];
});

export function Favourites() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
      <SectionHeading kicker="everyone asks for these" title="The favourites" />
      <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {FAVOURITES.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="mt-10 text-center">
        <Button asChild variant="soft" size="xl">
          <Link href="/menu">See the full menu</Link>
        </Button>
      </div>
    </section>
  );
}
