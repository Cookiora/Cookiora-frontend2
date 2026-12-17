import { Clock, MapPin } from "lucide-react";
import { cacheLife } from "next/cache";
import Link from "next/link";

import { Bow, InstagramIcon, Wordmark } from "@/components/atoms";
import { formatLkr, DELIVERY_FEE } from "@/lib/pricing";
import {
  ADDRESS_FULL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MAPS_URL,
  OPENING_HOURS,
  SITE_TAGLINE,
} from "@/lib/site";

/** The year is cached for a day, so the footer stays part of the static page. */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="scallop-top mt-24 bg-primary text-primary-foreground [--scallop:var(--color-primary)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Wordmark className="text-5xl" />
            <Bow className="w-12" />
          </div>
          <p className="mt-3 max-w-xs font-hand text-2xl">{SITE_TAGLINE}</p>
        </div>
        <div className="space-y-3 text-sm">
          <h2 className="font-poster text-xl uppercase tracking-wide">Find us</h2>
          <a href={MAPS_URL} target="_blank" rel="noreferrer" className="flex gap-2 hover:underline">
            <MapPin className="mt-0.5 size-4 shrink-0" />
            <span>{ADDRESS_FULL}</span>
          </a>
          <p className="flex gap-2">
            <Clock className="mt-0.5 size-4 shrink-0" />
            <span>{OPENING_HOURS}</span>
          </p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="flex gap-2 hover:underline"
          >
            <InstagramIcon className="mt-0.5 size-4 shrink-0" />
            <span>{INSTAGRAM_HANDLE}</span>
          </a>
        </div>
        <nav aria-label="Footer" className="space-y-3 text-sm">
          <h2 className="font-poster text-xl uppercase tracking-wide">Explore</h2>
          <Link href="/menu" className="block hover:underline">
            Menu and ordering
          </Link>
          <Link href="/celebrations" className="block hover:underline">
            Celebrations and bulk orders
          </Link>
          <Link href="/checkout" className="block hover:underline">
            Checkout
          </Link>
          <p className="pt-2 opacity-90">
            Delivery within Colombo: {formatLkr(DELIVERY_FEE)}, in one day.
          </p>
        </nav>
      </div>
      <div className="border-t border-primary-foreground/25 py-4 text-center text-xs opacity-90">
        © <CopyrightYear /> Cookiora. Baked in Mount Lavinia.
      </div>
    </footer>
  );
}
