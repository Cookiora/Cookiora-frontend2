import Link from "next/link";

import { Wordmark } from "@/components/atoms";
import { CartButton, NavLink } from "@/components/molecules";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-4 py-3 sm:flex sm:justify-between sm:px-6">
        <Link href="/" className="min-w-0 text-primary" aria-label="Cookiora home">
          <Wordmark className="text-3xl sm:text-4xl" />
        </Link>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <nav aria-label="Main" className="flex items-center">
            <NavLink href="/" exact className="hidden sm:block">
              Home
            </NavLink>
            <NavLink href="/menu">Menu</NavLink>
            <NavLink href="/celebrations">Celebrations</NavLink>
          </nav>
          <CartButton />
        </div>
      </div>
    </header>
  );
}
