import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { SectionHeading } from "@/components/section-heading";
import { packages, packagesNote, services, type ServiceItem } from "@/data/content";

function ServiceList({ items, iconClassName }: { items: ServiceItem[]; iconClassName: string }) {
  return (
    <ul className="mt-4 flex flex-col gap-3">
      {items.map((item) => {
        const text = typeof item === "string" ? item : item.text;
        return (
          <li key={text} className="flex flex-col gap-2">
            <div className="flex items-start gap-2 text-sm text-foreground/80">
              <CheckCircleIcon
                size={18}
                weight="fill"
                className={`mt-0.5 shrink-0 ${iconClassName}`}
                aria-hidden
              />
              {text}
            </div>
            {typeof item !== "string" && item.subItems.length > 0 ? (
              <ul className="ml-7 flex flex-col gap-1.5">
                {item.subItems.map((subItem) => (
                  <li key={subItem} className="text-sm text-foreground/70">
                    – {subItem}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function Services() {
  return (
    <section id="services" className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-8">
      <SectionHeading eyebrow="Work with me" title={services.heading} />
      <p className="mt-2 text-sm text-foreground/60">{services.note}</p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-none bg-card p-6 ring-1 ring-border">
          <p className="font-heading text-lg font-semibold text-foreground">
            {services.intro}
          </p>
          <ServiceList items={services.core} iconClassName="text-accent" />
        </div>

        <div className="rounded-none bg-card p-6 ring-1 ring-border">
          <h3 className="font-heading text-lg font-semibold text-foreground">
            {services.addOnsHeading}
          </h3>
          <ServiceList items={services.addOns} iconClassName="text-secondary" />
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
                <Stat label="concepts" value={pkg.concepts} />
                <Stat label="hooks" value={pkg.hooks} />
                <Stat label="CTAs" value={pkg.ctas} />
                <Stat label="total deliverables" value={pkg.totalDeliverables} />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm font-medium text-foreground/70">{packagesNote}</p>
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
