import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { creator } from "@/data/content";
import { SocialIcon } from "@/components/social-icon";
import { footer } from "@/data/content";

export function FooterCta() {
  return (
    <footer id="contact" className="bg-foreground text-background">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-6 py-20 text-center sm:px-8">
        <p className="max-w-xl text-lg leading-relaxed text-background/85">
          {footer.pitch}
        </p>
        <h2 className="font-heading text-3xl font-semibold sm:text-4xl">
          {footer.heading}
        </h2>
        <a
          href={`mailto:${footer.email}`}
          className="inline-flex items-center gap-2 rounded-none bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
        >
          <EnvelopeSimpleIcon size={18} weight="bold" aria-hidden />
          {footer.email}
        </a>
        <div className="mt-4 flex items-center gap-2">
          {creator.socials.map((social) => (
            <SocialIcon
              key={social.label}
              icon={social.icon}
              label={social.label}
              href={social.href}
              tone="onDark"
            />
          ))}
        </div>
        <p className="mt-8 text-xs text-background/50">
          © {new Date().getFullYear()} {creator.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
