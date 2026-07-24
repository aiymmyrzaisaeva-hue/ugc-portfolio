import Link from "next/link";
import { creator } from "@/data/content";
import { SocialIcon } from "@/components/social-icon";

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4 sm:px-8">
        <Link
          href="#top"
          className="font-heading text-lg font-semibold text-foreground"
        >
          {creator.name}
        </Link>
        <nav className="hidden items-center gap-8 sm:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {creator.socials.map((social) => (
            <SocialIcon
              key={social.label}
              icon={social.icon}
              label={social.label}
              href={social.href}
            />
          ))}
        </div>
      </div>
    </header>
  );
}
