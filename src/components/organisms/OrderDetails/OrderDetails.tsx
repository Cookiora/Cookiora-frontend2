import { formatLkr } from "@/lib/pricing";
import { confirmSearchSchema } from "@/lib/schemas";
import { ADDRESS_SHORT } from "@/lib/site";

type SearchParams = Record<string, string | string[] | undefined>;

/** The order number, total and fulfilment read from the confirmation URL. Render inside <Suspense>. */
export async function OrderDetails({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const { ref, total, by } = confirmSearchSchema.parse(await searchParams);
  if (!ref && !total && !by) return null;

  return (
    <dl className="mt-8 w-full space-y-3 rounded-3xl border border-border bg-card p-6 text-left">
      {ref ? (
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Order number</dt>
          <dd className="font-bold">{ref}</dd>
        </div>
      ) : null}
      {total ? (
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Total</dt>
          <dd className="font-bold">{formatLkr(total)}</dd>
        </div>
      ) : null}
      {by ? (
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">How you&apos;ll get it</dt>
          <dd className="text-right font-bold">
            {by === "delivery" ? "Delivery within Colombo, in one day" : `Pickup at ${ADDRESS_SHORT}`}
          </dd>
        </div>
      ) : null}
    </dl>
  );
}

export function OrderDetailsSkeleton() {
  return <div className="mt-8 h-36 w-full animate-pulse rounded-3xl bg-secondary" />;
}
