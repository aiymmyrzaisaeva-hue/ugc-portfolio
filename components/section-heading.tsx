import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  className,
}: {
  eyebrow?: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {eyebrow ? (
        <span className="text-sm font-semibold uppercase tracking-wider text-accent">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}
