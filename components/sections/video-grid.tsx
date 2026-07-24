import { PlayIcon } from "@phosphor-icons/react/dist/ssr";
import { SectionHeading } from "@/components/section-heading";
import { videos, type Video } from "@/data/content";

function VideoCard({ video }: { video: Video }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="group relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-foreground/80 to-foreground ring-1 ring-border">
        <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
          {video.tag}
        </span>
        <span className="absolute bottom-3 right-3 rounded-full bg-background/90 px-2.5 py-1 text-xs font-semibold text-foreground">
          {video.durationLabel}
        </span>
        <div className="flex h-full w-full items-center justify-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-background/90 transition-transform group-hover:scale-105">
            <PlayIcon size={22} weight="fill" className="text-foreground" aria-hidden />
          </div>
        </div>
      </div>
      <p className="text-sm font-medium text-foreground/80">{video.title}</p>
    </div>
  );
}

export function VideoGrid() {
  return (
    <section id="work" className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-8">
      <SectionHeading eyebrow="Portfolio" title="Paid Ad Usage" className="mb-10" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </section>
  );
}
