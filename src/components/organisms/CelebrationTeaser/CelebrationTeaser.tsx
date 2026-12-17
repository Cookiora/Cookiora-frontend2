import Link from "next/link";

import { ProductImage } from "@/components/atoms";
import { Button } from "@/components/ui/button";
import { SITE_IMAGES } from "@/lib/menu";

export function CelebrationTeaser() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="grid overflow-hidden rounded-[2.5rem] bg-blush md:grid-cols-2">
        <ProductImage
          src={SITE_IMAGES.celebration}
          alt="A dessert table with cookies, brownies and bow-tied boxes"
          sizes="(min-width: 768px) 560px, 100vw"
          className="aspect-[4/3] size-full"
        />
        <div className="flex flex-col justify-center p-8 sm:p-12">
          <p className="font-hand text-3xl text-foreground">weddings, birthdays, office treats</p>
          <h2 className="mt-1 font-display text-5xl text-foreground">We cater celebrations</h2>
          <p className="mt-4 text-foreground/80">
            Tell us the date and the headcount, and we&apos;ll put together cookies, brownies and
            savoury bites for the whole party.
          </p>
          <div className="mt-6">
            <Button asChild variant="candy" size="xl">
              <Link href="/celebrations">Send an enquiry</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
