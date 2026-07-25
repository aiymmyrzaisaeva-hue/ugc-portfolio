import {
  InstagramLogoIcon,
  ThreadsLogoIcon,
  TiktokLogoIcon,
  XLogoIcon,
} from "@phosphor-icons/react/dist/ssr";

const ICONS = {
  tiktok: TiktokLogoIcon,
  instagram: InstagramLogoIcon,
  x: XLogoIcon,
  threads: ThreadsLogoIcon,
} as const;

// Two-tone rule: the circle fill inverts to match the section it sits on
// (dark fill on light sections, light fill on dark sections) so the pill
// stays visible everywhere. Both tones shift to Meadow Green on hover.
const TONE_CLASSES = {
  onLight: "bg-foreground text-background hover:bg-accent",
  onDark: "group bg-background text-foreground hover:bg-accent",
} as const;

export function SocialIcon({
  icon,
  label,
  href,
  tone = "onLight",
}: {
  icon: keyof typeof ICONS;
  label: string;
  href: string;
  tone?: keyof typeof TONE_CLASSES;
}) {
  const Icon = ICONS[icon];
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      className={`flex size-11 items-center justify-center rounded-none transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${TONE_CLASSES[tone]}`}
    >
      <Icon
        size={20}
        weight="fill"
        className={tone === "onDark" ? "transition-colors group-hover:text-background" : undefined}
      />
    </a>
  );
}
