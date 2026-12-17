import { Bow } from "@/components/atoms";
import { BoxCard } from "@/components/molecules";
import { productsIn } from "@/lib/menu";

export function BoxesSection() {
  return (
    <section className="scallop-top bg-coral text-coral-foreground [--scallop:var(--color-coral)]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <Bow className="w-20" />
          <h2 className="font-display text-5xl sm:text-6xl">Boxes worth unwrapping</h2>
          <p className="max-w-lg text-lg opacity-95">
            One pink, one red, both tied with a white bow. Pick a box, we&apos;ll fill it.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {productsIn("boxes").map((product) => (
            <BoxCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
