import { InstagramLogoIcon, TiktokLogoIcon, XLogoIcon } from "@phosphor-icons/react/dist/ssr";

const ICONS = {
  tiktok: TiktokLogoIcon,
  instagram: InstagramLogoIcon,
  x: XLogoIcon,
} as const;

export function SocialIcon({
  icon,
  label,
  href,
}: {
  icon: keyof typeof ICONS;
  label: string;
  href: string;
}) {
  const Icon = ICONS[icon];
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      className="flex size-11 items-center justify-center rounded-full bg-foreground text-background transition-transform hover:-translate-y-0.5 hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <Icon size={20} weight="fill" />
    </a>
  );
}
