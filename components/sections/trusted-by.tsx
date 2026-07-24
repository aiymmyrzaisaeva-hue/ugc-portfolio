import { trustedBy } from "@/data/content";

export function TrustedBy() {
  return (
    <section className="border-y border-border/70 bg-muted/60">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-6 py-10 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-foreground/60">
          {trustedBy.heading}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {trustedBy.brands.map((brand) => (
            <span
              key={brand}
              className="rounded-full bg-card px-4 py-2 text-sm font-medium text-foreground/70 ring-1 ring-border"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
