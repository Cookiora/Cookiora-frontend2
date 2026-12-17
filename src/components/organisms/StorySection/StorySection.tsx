"use client";

import { useState } from "react";

import { Bow, ProductImage } from "@/components/atoms";
import { SITE_IMAGES } from "@/lib/menu";
import { cn } from "@/lib/utils";

const CHAPTERS = [
  {
    tab: "The first batch",
    title: "It starts with butter, brown sugar and zero self-control.",
    body: "Every Cookiora cookie is baked thick, loaded heavy and pulled from the oven while the middle is still soft. Then came the brownies. Then the cheese bombs. We still don't know how to stop.",
    image: SITE_IMAGES.storyBake,
    alt: "A tray of loaded cookies fresh from the oven",
    note: "still warm!",
  },
  {
    tab: "The bow",
    title: "Then we tie a bow on it.",
    body: "Pink boxes, red boxes, white bows. Our little café on Old Quarry Road is all blush walls and ribbons, and every order leaves looking like a present. Because it is one.",
    image: SITE_IMAGES.storyCafe,
    alt: "The pink Cookiora café interior with bows on the wall",
    note: "come sit with us",
  },
] as const;

export function StorySection() {
  const [index, setIndex] = useState(0);
  const chapter = CHAPTERS[index] ?? CHAPTERS[0];

  return (
    <section id="story" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="relative mx-auto w-full max-w-sm">
          <div className="-rotate-2 rounded-3xl bg-card p-3 pb-14 shadow-soft">
            <ProductImage
              key={chapter.image}
              src={chapter.image}
              alt={chapter.alt}
              sizes="384px"
              className="aspect-[4/5] rounded-2xl"
              imageClassName="animate-in fade-in duration-500"
            />
            <p className="absolute inset-x-0 bottom-3 text-center font-hand text-3xl text-primary">
              {chapter.note}
            </p>
          </div>
          <Bow className="absolute -right-5 -top-6 w-20 rotate-12 text-primary" />
        </div>

        <div>
          <p className="font-poster text-lg uppercase tracking-widest text-coral">
            Our story · Chapter {index + 1} of {CHAPTERS.length}
          </p>
          <h2
            key={chapter.title}
            className="mt-3 font-display text-4xl leading-tight text-primary animate-in fade-in slide-in-from-bottom-2 duration-500 sm:text-5xl"
          >
            {chapter.title}
          </h2>
          <p className="mt-5 max-w-md text-lg text-foreground/80">{chapter.body}</p>
          <div className="mt-8 flex flex-wrap gap-3" role="tablist" aria-label="Story chapters">
            {CHAPTERS.map((c, i) => (
              <button
                key={c.tab}
                type="button"
                role="tab"
                aria-selected={i === index}
                onClick={() => setIndex(i)}
                className={cn(
                  "cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold",
                  i === index
                    ? "bg-primary text-primary-foreground shadow-candy"
                    : "border-2 border-primary text-primary hover:bg-secondary",
                )}
              >
                {i + 1}. {c.tab}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
