export function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="text-center">
      <p className="font-hand text-3xl text-coral">{kicker}</p>
      <h2 className="mt-1 font-display text-5xl text-primary sm:text-6xl">{title}</h2>
    </div>
  );
}
