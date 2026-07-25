import { TrendUpIcon } from "@phosphor-icons/react/dist/ssr";
import { analytics } from "@/data/content";

export function Analytics() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-8">
      <div className="flex flex-col items-center gap-4 rounded-none bg-secondary px-8 py-12 text-center text-secondary-foreground sm:py-16">
        <span className="text-sm font-semibold uppercase tracking-wider text-secondary-foreground/70">
          {analytics.eyebrow}
        </span>
        <h2 className="font-heading text-3xl font-semibold sm:text-4xl">
          {analytics.headline}
        </h2>
        <p className="text-lg text-secondary-foreground/85">
          Brand partner: <span className="font-semibold">{analytics.brand}</span>
        </p>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
          {analytics.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex min-w-28 flex-col items-center gap-1 rounded-none bg-secondary-foreground/10 px-6 py-4"
            >
              <span className="font-heading text-2xl font-semibold">{stat.value}</span>
              <span className="text-xs font-semibold uppercase tracking-wider text-secondary-foreground/70">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-2 inline-flex items-center gap-2 rounded-none bg-secondary-foreground/10 px-4 py-2 text-sm font-semibold">
          <TrendUpIcon size={18} weight="bold" className="text-secondary-foreground" aria-hidden />
          {analytics.note}
        </div>
      </div>
    </section>
  );
}
