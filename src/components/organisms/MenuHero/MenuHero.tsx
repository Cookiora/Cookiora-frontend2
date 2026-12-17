import { Bow } from "@/components/atoms";

export function MenuHero() {
  return (
    <section className="dotted bg-blush">
      <div className="relative mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
        <Bow className="absolute left-4 top-6 w-16 -rotate-12 sm:left-16 sm:w-24" />
        <Bow className="absolute bottom-6 right-4 w-16 rotate-12 sm:right-16 sm:w-24" />
        <h1 className="font-display text-6xl text-card drop-shadow-[0_3px_0_var(--color-primary)] sm:text-7xl">
          CooKIóRA
        </h1>
        <p className="font-poster text-2xl uppercase tracking-[0.5em] text-card">Menu</p>
        <p className="mx-auto mt-4 max-w-md text-foreground/80">
          Tap “Add” on anything you like. All prices in Sri Lankan rupees.
        </p>
      </div>
    </section>
  );
}
