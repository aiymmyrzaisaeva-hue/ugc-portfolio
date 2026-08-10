"use client";

import { useState } from "react";
import { CheckCircleIcon, PlayIcon, TrendUpIcon } from "@phosphor-icons/react/dist/ssr";
import { caseStudy, glissitVideos, type Video } from "@/data/content";

function CaseStudyVideoCard({ video }: { video: Video }) {
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <div className="group relative aspect-[9/16] w-full overflow-hidden rounded-none bg-gradient-to-b from-secondary-foreground/40 to-secondary-foreground ring-1 ring-secondary-foreground/20">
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
      {video.result ? (
        <p className="flex items-center justify-center gap-1 text-xs font-semibold text-secondary-foreground">
          <CheckCircleIcon size={14} weight="fill" aria-hidden />
          {video.result}
        </p>
      ) : null}
    </div>
  );
}

export function Analytics() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-8">
      <div className="flex flex-col items-center gap-8 rounded-none bg-secondary px-8 py-12 text-center text-secondary-foreground sm:py-16">
        <div className="flex flex-col items-center gap-4">
          <span className="text-sm font-semibold uppercase tracking-wider text-secondary-foreground/70">
            {caseStudy.eyebrow}
          </span>
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">
            {caseStudy.headline}
          </h2>
          <p className="text-lg text-secondary-foreground/85">
            Brand partner: <span className="font-semibold">{caseStudy.brand}</span>
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            {caseStudy.stats.map((stat) => (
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
            {caseStudy.note}
          </div>
        </div>

        <div className="grid w-full max-w-xl grid-cols-2 gap-4 sm:gap-6">
          {glissitVideos.map((video) => (
            <CaseStudyVideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
}
