"use client"

import { useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { ProjectVideo as Video } from "@/data/projects";
import { cn } from "@/lib/utils";

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

// A demo film: a still with one large play button, then the browser's own player. Nothing downloads
// until someone presses play. The chapters double as a text version of what the film shows.
export default function ProjectVideo({ video, sizes, priority, chapters = false, className }: {
  video: Video;
  sizes: string;
  priority?: boolean;
  /** List the chapters under the player; each one jumps to its moment */
  chapters?: boolean;
  className?: string;
}) {
  const player = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(-1);

  const playFrom = (seconds?: number) => {
    const el = player.current;
    if (!el) return;
    setStarted(true);
    if (seconds !== undefined) el.currentTime = seconds;
    // Refused or interrupted: the player's own controls are on screen by now
    el.play().catch(() => {});
    el.focus({ preventScroll: true });
  };

  return (
    <div className={className}>
      <div className="relative aspect-video overflow-hidden rounded-xl border border-zinc-200 bg-zinc-900 dark:border-zinc-800">
        <video ref={player} src={video.src} preload="none" playsInline controls={started} tabIndex={started ? 0 : -1}
          aria-label={video.title} className="h-full w-full"
          onPlay={() => setStarted(true)}
          onTimeUpdate={(e) => {
            const now = e.currentTarget.currentTime;
            setCurrent(video.chapters.findLastIndex((c) => now >= c.at));
          }} />
        {!started && (
          <button type="button" onClick={() => playFrom()} aria-label={`Play: ${video.title}, ${video.length}`}
            className="group/play absolute inset-0 grid place-items-center">
            <Image src={video.poster} alt="" fill placeholder="blur" sizes={sizes} priority={priority} className="object-cover" />
            <span className="absolute inset-0 bg-zinc-950/30 transition-colors group-hover/play:bg-zinc-950/15" />
            <span className="relative inline-flex items-center gap-3 rounded-full bg-white py-2.5 pl-2.5 pr-5 font-semibold text-zinc-950 shadow-lg sm:py-3 sm:pl-3 sm:pr-6 sm:text-lg">
              <span className="bg-gradient-brand grid h-11 w-11 place-items-center rounded-full text-white sm:h-12 sm:w-12">
                <Play aria-hidden className="ml-0.5 h-5 w-5 fill-current" />
              </span>
              Watch the demo
              <span className="font-normal text-zinc-600">{video.length}</span>
            </span>
          </button>
        )}
      </div>

      {chapters && (
        <div className="mt-4">
          <h2 className="mb-2 text-sm font-semibold text-zinc-600 dark:text-zinc-400">Jump to a moment</h2>
          <ol className="grid gap-x-6 sm:grid-cols-2">
            {video.chapters.map((c, i) => (
              <li key={c.at}>
                <button type="button" onClick={() => playFrom(c.at)} aria-current={i === current ? "true" : undefined}
                  className={cn(
                    "flex min-h-11 w-full items-baseline gap-3 rounded-lg px-2 py-2.5 text-left transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-900",
                    i === current ? "font-semibold text-zinc-950 dark:text-white" : "text-zinc-700 dark:text-zinc-300"
                  )}>
                  <span className="shrink-0 text-sm tabular-nums text-cyan-800 dark:text-cyan-400">{clock(c.at)}</span>
                  {c.label}
                </button>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
