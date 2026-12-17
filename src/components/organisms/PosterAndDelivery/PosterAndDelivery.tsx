import { Clock, MapPin, Truck } from "lucide-react";

import { ProductImage } from "@/components/atoms";
import { AddToCartButton, InfoRow } from "@/components/molecules";
import { getProduct } from "@/lib/menu";
import { DELIVERY_FEE, formatLkr } from "@/lib/pricing";
import { ADDRESS_SHORT, MAPS_URL, OPENING_HOURS } from "@/lib/site";

export function PosterAndDelivery() {
  const bomb = getProduct("garlic-cheese-bomb");

  return (
    <section className="scallop-top bg-background [--scallop:var(--color-background)]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-2">
        {bomb ? (
          <div className="relative mx-auto w-full max-w-sm rotate-2 bg-card p-6 pb-8 text-center shadow-xl">
            <span className="absolute -top-3 left-1/2 h-7 w-24 -translate-x-1/2 -rotate-3 bg-blush/80" />
            <h2 className="text-3xl font-bold leading-tight">Have you seen our cheese bomb?</h2>
            <ProductImage
              src={bomb.image}
              alt="A garlic cheese bomb on a plate"
              sizes="336px"
              className="mt-4 aspect-square"
            />
            <p className="mt-4 text-lg">
              It&apos;s not missing or anything.
              <br />I just thought y&apos;all should see it.
            </p>
            <AddToCartButton productId={bomb.id} variant="candy" className="mt-5">
              Fine, add one · {formatLkr(bomb.price)}
            </AddToCartButton>
          </div>
        ) : null}

        <div>
          <p className="font-hand text-3xl text-coral">how to get your hands on it</p>
          <h2 className="mt-1 font-display text-5xl text-primary">Pickup or delivery</h2>
          <ul className="mt-8 space-y-4">
            <InfoRow icon={Truck} title={`Delivery within Colombo: ${formatLkr(DELIVERY_FEE)}`}>
              One-day delivery inside Colombo, straight to your door.
            </InfoRow>
            <InfoRow icon={MapPin} title="Pickup from the café: free">
              {ADDRESS_SHORT}.{" "}
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                Open in Maps
              </a>
            </InfoRow>
            <InfoRow icon={Clock} title={OPENING_HOURS}>
              Come for a cookie, stay for the bows.
            </InfoRow>
          </ul>
        </div>
      </div>
    </section>
  );
}
