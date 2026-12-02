"use client";

import { useRef } from "react";
import Image from "next/image";
import { projects } from "@/content/projects";
import { useVideoPlayback } from "@/hooks/use-video-playback";
import { fillTemplate } from "@/lib/fill-template";
import { desktopUpQuery } from "@/lib/media";
import type { ProjectVideo } from "@/types/content";

type ProjectsVideoProps = {
  video?: ProjectVideo;
  title: string;
  award?: string;
  posterSizes: string;
  isPosterPriority?: boolean;
};

export function ProjectsVideo({
  video,
  title,
  award,
  posterSizes,
  isPosterPriority = false,
}: ProjectsVideoProps) {
  const element = useRef<HTMLVideoElement>(null);
  const { isPlaying, togglePlayback } = useVideoPlayback(element);

  return (
    <div className="sections-projects-video overflow-hidden rounded-2xl border border-ink-800 bg-ink-950">
      <div aria-hidden="true" className="flex gap-1.5 border-b border-ink-800 px-4 py-3">
        <span className="size-2.5 rounded-full bg-taupe-700" />
        <span className="size-2.5 rounded-full bg-taupe-700" />
        <span className="size-2.5 rounded-full bg-ember-600" />
      </div>
      <div className="relative aspect-video overflow-hidden">
        <div className="sections-projects-video__media absolute inset-0">
          {video ? (
            <>
              {/* A responsive image in place of the poster attribute, so phones download a smaller poster */}
              <Image
                src={video.poster}
                alt=""
                fill
                sizes={posterSizes}
                loading={isPosterPriority ? "eager" : "lazy"}
                fetchPriority={isPosterPriority ? "high" : "auto"}
                className="object-cover object-top"
              />
              <video
                ref={element}
                aria-label={fillTemplate(projects.videoLabel, { title })}
                muted
                loop
                playsInline
                preload="none"
                className="absolute inset-0 size-full object-cover object-top"
              >
                {/* Large screens get 1440p; HEVC covers Safari on Macs without AV1 decoding. */}
                {video.large && (
                  <>
                    <source
                      src={video.large.webm}
                      type='video/webm; codecs="av01.0.12M.08"'
                      media={desktopUpQuery}
                    />
                    <source
                      src={video.large.mp4}
                      type='video/mp4; codecs="hvc1.1.6.L150.90"'
                      media={desktopUpQuery}
                    />
                  </>
                )}
                {video.webm && <source src={video.webm} type="video/webm" />}
                <source src={video.mp4} type="video/mp4" />
              </video>
            </>
          ) : (
            <p
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center heading-xs text-taupe-600"
            >
              {title}
            </p>
          )}
        </div>
        {award && (
          <p className="sections-projects-video__award absolute bottom-3 left-3 z-10 inline-flex items-center gap-2 rounded-full bg-ember-600 py-2 pr-4 pl-3 heading-3xs text-paper-50 uppercase shadow-[0_12px_32px_-8px_rgb(11_10_9/0.6)] ring-1 ring-paper-50/25 md:bottom-5 md:left-5 md:gap-2.5 md:py-2.5 md:pr-5 md:pl-3.5">
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-current">
              <path d="M8 1l1.9 4.1 4.5.5-3.4 3 1 4.4L8 10.8 4 13l1-4.4-3.4-3 4.5-.5z" />
            </svg>
            {award}
          </p>
        )}
        {video && (
          <button
            type="button"
            aria-label={fillTemplate(isPlaying ? projects.pauseVideo : projects.playVideo, {
              title,
            })}
            onClick={togglePlayback}
            className="sections-projects-video__toggle pointer-events-auto absolute right-3 bottom-3 z-20 flex size-10 items-center justify-center rounded-full bg-ink-900/80 text-paper-100 ring-1 ring-paper-50/25 hover:bg-ember-600 focus-visible:bg-ember-600 focus-visible:outline-accent md:right-5 md:bottom-5 md:size-11"
          >
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-current">
              {isPlaying ? (
                <path d="M4 3h3v10H4zM9 3h3v10H9z" />
              ) : (
                <path d="M5 2.5l8.5 5.5L5 13.5z" />
              )}
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
