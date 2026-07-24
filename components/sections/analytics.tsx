import { TrendUpIcon } from "@phosphor-icons/react/dist/ssr";
import { analytics } from "@/data/content";

export function Analytics() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-8">
      <div className="flex flex-col items-center gap-4 rounded-3xl bg-secondary px-8 py-12 text-center text-secondary-foreground sm:py-16">
        <span className="text-sm font-semibold uppercase tracking-wider text-secondary-foreground/70">
          IG analytics &amp; stats
        </span>
        <h2 className="font-heading text-3xl font-semibold sm:text-4xl">
          {analytics.handle}
        </h2>
        <p className="text-lg text-secondary-foreground/85">{analytics.followers}</p>
        <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-secondary-foreground/10 px-4 py-2 text-sm font-semibold">
          <TrendUpIcon size={18} weight="bold" className="text-primary" aria-hidden />
          {analytics.growthNote}
        </div>
      </div>
    </section>
  );
}
