import { CameraIcon, CheckCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { SectionHeading } from "@/components/section-heading";
import {
  packages,
  packagesNote,
  photography,
  services,
} from "@/data/content";

export function Services() {
  return (
    <section id="services" className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-8">
      <SectionHeading eyebrow="Work with me" title={services.heading} />
      <p className="mt-2 text-sm text-foreground/60">{services.note}</p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-none bg-card p-6 ring-1 ring-border">
          <h3 className="font-heading text-lg font-semibold text-foreground">
            Core deliverables
          </h3>
          <ul className="mt-4 flex flex-col gap-3">
            {services.core.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-foreground/80">
                <CheckCircleIcon
                  size={18}
                  weight="fill"
                  className="mt-0.5 shrink-0 text-accent"
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-none bg-card p-6 ring-1 ring-border">
          <h3 className="font-heading text-lg font-semibold text-foreground">Add-ons</h3>
          <ul className="mt-4 flex flex-col gap-3">
            {services.addOns.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-foreground/80">
                <CheckCircleIcon
                  size={18}
                  weight="fill"
                  className="mt-0.5 shrink-0 text-secondary"
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-foreground/50">{services.addOnsNote}</p>
        </div>
      </div>

      <div className="mt-10">
        <h3 className="font-heading text-lg font-semibold text-foreground">
          Package Bundles
        </h3>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="flex flex-col gap-4 rounded-none bg-foreground p-6 text-background"
            >
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                {pkg.name}
              </span>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <Stat label="Concepts" value={pkg.concepts} />
                <Stat label="Hooks" value={pkg.hooks} />
                <Stat label="CTAs" value={pkg.ctas} />
                <Stat label="Total deliverables" value={pkg.totalDeliverables} />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm font-medium text-foreground/70">{packagesNote}</p>
      </div>

      <div className="mt-10 flex items-center gap-4 rounded-none bg-muted/70 p-6 ring-1 ring-border">
        <CameraIcon size={28} weight="duotone" className="shrink-0 text-accent" aria-hidden />
        <div>
          <h3 className="font-heading text-lg font-semibold text-foreground">
            {photography.heading}
          </h3>
          <p className="text-sm text-foreground/70">{photography.detail}</p>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="font-heading text-2xl font-semibold text-primary">{value}</span>
      <span className="text-xs text-background/70">{label}</span>
    </div>
  );
}
