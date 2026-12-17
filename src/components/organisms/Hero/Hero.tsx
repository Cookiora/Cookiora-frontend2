import { MapPin, ShoppingBag } from "lucide-react";
import Link from "next/link";

import { Bow, ProductImage } from "@/components/atoms";
import { Button } from "@/components/ui/button";
import { SITE_IMAGES } from "@/lib/menu";
import { DELIVERY_FEE, formatLkr } from "@/lib/pricing";

export function Hero() {
  return (
    <section className="dotted relative overflow-hidden bg-secondary">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-20 pt-12 sm:px-6 md:grid-cols-[1.05fr_0.95fr] md:pb-24 md:pt-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-1.5 text-sm font-semibold text-primary shadow-sm">
            <MapPin className="size-4" /> Mount Lavinia · Open 3:00 to 9:30 PM
          </p>
          <h1 className="mt-6 font-display text-6xl leading-[0.95] text-primary sm:text-7xl lg:text-8xl">
            Flavours that <span className="text-coral">inspire</span> smiles.
          </h1>
          <p className="mt-6 max-w-md text-lg text-foreground/80">
            Loaded cookies, fudgy brownies and cheesy savoury bakes, boxed in pink and tied with a
            white bow.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild variant="candy" size="xl">
              <Link href="/menu">
                <ShoppingBag /> Order now
              </Link>
            </Button>
            <Button asChild variant="soft" size="xl">
              <a href="#story">Our story</a>
            </Button>
          </div>
          <p className="mt-8 font-hand text-2xl text-secondary-foreground">
            psst… one-day delivery inside Colombo for {formatLkr(DELIVERY_FEE)}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="overflow-hidden rounded-b-[2.5rem] rounded-t-[999px] border-8 border-card bg-card shadow-soft">
            <ProductImage
              src={SITE_IMAGES.hero}
              alt="Cookiora's red and pink boxes with white bows, beside two chocolate chip cookies"
              sizes="(min-width: 768px) 448px, 100vw"
              className="aspect-[4/5]"
              hero
            />
          </div>
          <Bow className="absolute -left-6 top-10 w-24 -rotate-12 text-coral drop-shadow-md sm:-left-10 sm:w-28" />
          <div className="absolute -right-2 bottom-10 grid size-28 rotate-12 place-items-center rounded-full bg-coral p-3 text-center font-poster text-sm uppercase leading-tight tracking-wide text-coral-foreground shadow-lg sm:-right-6 sm:size-32 sm:text-base">
            Baked fresh every day
          </div>
        </div>
      </div>
    </section>
  );
}
