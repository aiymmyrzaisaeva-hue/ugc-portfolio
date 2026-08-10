"use client";

import { useState } from "react";
import Image from "next/image";
import {
  EnvelopeSimpleIcon,
  MapPinIcon,
  TrendUpIcon,
  UserCircleIcon,
} from "@phosphor-icons/react/dist/ssr";
import { creator, proofHighlight } from "@/data/content";

export function Hero() {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section id="top" className="mx-auto w-full max-w-6xl px-6 pt-12 pb-20 sm:px-8 sm:pt-20">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-16">
        <div className="flex flex-col gap-4">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-none bg-gradient-to-br from-primary via-secondary/70 to-accent/70">
            {creator.introVideoUrl ? (
              <video
                src={creator.introVideoUrl}
                poster={creator.introVideoPoster}
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
            ) : photoFailed ? (
              <div className="flex h-full w-full items-center justify-center">
                <UserCircleIcon
                  size={96}
                  weight="light"
                  className="text-background/90"
                  aria-hidden
                />
              </div>
            ) : (
              <Image
                src={creator.photoUrl}
                alt={creator.photoAlt}
                fill
                sizes="(min-width: 1024px) 380px, 100vw"
                className="object-cover"
                priority
                onError={() => setPhotoFailed(true)}
              />
            )}
            {!creator.introVideoUrl && photoFailed ? (
              <div className="absolute bottom-4 left-4 right-4 rounded-none bg-background/85 px-3 py-2 text-center text-xs font-medium text-foreground/70 backdrop-blur">
                Add photo at public{creator.photoUrl}
              </div>
            ) : null}
          </div>
          <p className="flex items-center justify-center gap-1.5 text-sm font-semibold text-foreground/80">
            <MapPinIcon size={16} weight="fill" className="text-accent" aria-hidden />
            {creator.location}
          </p>
          <p className="text-center text-sm text-foreground/70">
            Contact:{" "}
            <a
              href={`mailto:${creator.email}`}
              className="font-semibold text-secondary underline-offset-4 hover:underline"
            >
              {creator.email}
            </a>
          </p>
        </div>

        <div className="flex flex-col justify-center gap-6">
          <div className="flex flex-col gap-3">
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">
              {creator.role}
            </span>
            <h1 className="font-heading text-4xl font-bold leading-tight text-foreground sm:text-6xl">
              Meet {creator.name}
            </h1>
          </div>

          <ul className="flex flex-col gap-2 text-lg text-foreground/80">
            {creator.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2">
                <span className="mt-3 size-1.5 shrink-0 rounded-none bg-primary" aria-hidden />
                {bullet}
              </li>
            ))}
          </ul>

          <p className="max-w-xl text-xl leading-relaxed text-foreground">
            {creator.pitch}
          </p>

          <div className="inline-flex w-fit items-center gap-2 rounded-none bg-foreground px-4 py-3 text-background">
            <TrendUpIcon size={18} weight="bold" className="text-primary" aria-hidden />
            <div className="flex flex-col">
              <span className="text-sm font-semibold">{proofHighlight.label}</span>
              <span className="text-xs text-background/70">{proofHighlight.detail}</span>
            </div>
          </div>

          <a
            href="#contact"
            className="inline-flex w-fit items-center gap-2 rounded-none bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            <EnvelopeSimpleIcon size={18} weight="bold" aria-hidden />
            Let&apos;s work together
          </a>
        </div>
      </div>
    </section>
  );
}
