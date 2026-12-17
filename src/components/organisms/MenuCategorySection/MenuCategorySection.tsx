import { ProductCard } from "@/components/molecules";
import { productsIn, type Category } from "@/lib/menu";

export function MenuCategorySection({ category }: { category: Category }) {
  return (
    <section id={category.id} className="scroll-mt-36">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1 border-b-2 border-dashed border-blush pb-3">
        <h2 className="font-poster text-4xl uppercase tracking-wide text-foreground sm:text-5xl">
          {category.name}
        </h2>
        <p className="font-hand text-2xl text-coral">{category.blurb}</p>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {productsIn(category.id).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
