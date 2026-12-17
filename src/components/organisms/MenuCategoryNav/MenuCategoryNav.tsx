import type { Category } from "@/lib/menu";

/** Sticky row of chips that jump to each menu section. */
export function MenuCategoryNav({ categories }: { categories: Category[] }) {
  return (
    <nav
      aria-label="Menu sections"
      className="sticky top-[68px] z-30 border-b border-border bg-background/95 backdrop-blur-md"
    >
      <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3 sm:px-6">
        {categories.map((category) => (
          <li key={category.id} className="shrink-0">
            <a
              href={`#${category.id}`}
              className="block rounded-full border border-border bg-card px-4 py-1.5 text-sm font-semibold text-secondary-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              {category.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
