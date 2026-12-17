import { ProductImage } from "@/components/atoms";
import { SITE_IMAGES } from "@/lib/menu";

export function CelebrationsHero() {
  return (
    <section className="dotted bg-secondary">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2">
        <div>
          <p className="font-hand text-3xl text-coral">weddings · birthdays · office treats</p>
          <h1 className="mt-1 font-display text-6xl leading-none text-primary sm:text-7xl">
            Let&apos;s sweeten your celebration
          </h1>
          <p className="mt-5 max-w-md text-lg text-foreground/80">
            We take bulk orders for weddings, engagements, birthdays, parties and office treats.
            Tell us what you&apos;re planning and we&apos;ll get back to you.
          </p>
        </div>
        <ProductImage
          src={SITE_IMAGES.celebration}
          alt="A dessert table with cookies, brownies and bow-tied boxes"
          sizes="(min-width: 768px) 536px, 100vw"
          className="aspect-[4/3] w-full rounded-[2.5rem] border-8 border-card shadow-soft"
          hero
        />
      </div>
    </section>
  );
}
