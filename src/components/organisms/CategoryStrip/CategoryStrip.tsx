import { Bow } from "@/components/atoms";

const WORDS = ["Cookies", "Brownies", "Savoury bakes", "Frappes", "Mojitos", "Gift boxes"];

export function CategoryStrip() {
  return (
    <div className="scallop-top bg-primary text-primary-foreground [--scallop:var(--color-primary)]">
      <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 py-4 font-poster text-lg uppercase tracking-wider sm:text-xl">
        {WORDS.map((word, i) => (
          <li key={word} className="flex items-center gap-6">
            <span>{word}</span>
            {i < WORDS.length - 1 ? <Bow className="w-6" /> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
