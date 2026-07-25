"use client";

import { useState } from "react";
import { CheckCircleIcon, PlayIcon } from "@phosphor-icons/react/dist/ssr";
import { SectionHeading } from "@/components/section-heading";
import { videos, glissitVideos, type Video } from "@/data/content";

function VideoCard({ video }: { video: Video }) {
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <div className="group relative aspect-[9/16] w-full overflow-hidden rounded-none bg-gradient-to-b from-foreground/80 to-foreground ring-1 ring-border">
        <span className="absolute left-3 top-3 z-10 rounded-none bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
          {video.tag}
        </span>
        <span className="absolute bottom-3 right-3 z-10 rounded-none bg-background/90 px-2.5 py-1 text-xs font-semibold text-foreground">
          {video.durationLabel}
        </span>
        {videoFailed ? (
          <div className="flex h-full w-full items-center justify-center">
            <div className="flex size-14 items-center justify-center rounded-none bg-background/90 transition-transform group-hover:scale-105">
              <PlayIcon size={22} weight="fill" className="text-foreground" aria-hidden />
            </div>
          </div>
        ) : (
          <video
            src={video.videoUrl}
            controls
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
            onError={() => setVideoFailed(true)}
          />
        )}
      </div>
      <p className="text-sm font-medium text-foreground/80">{video.title}</p>
      {video.result ? (
        <p className="flex items-center gap-1 text-xs font-semibold text-accent">
          <CheckCircleIcon size={14} weight="fill" aria-hidden />
          {video.result}
        </p>
      ) : null}
    </div>
  );
}

export function VideoGrid() {
  return (
    <section id="work" className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-8">
      <SectionHeading eyebrow="Portfolio" title="Organic Examples" className="mb-10" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>

      <SectionHeading eyebrow="Brand Deal Results" title="Glissit Campaign" className="mb-10 mt-16" />
      <div className="grid max-w-xl grid-cols-2 gap-4 sm:gap-6">
        {glissitVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </section>
  );
}
