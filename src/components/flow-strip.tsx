"use client"

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowRight, RotateCcw, ShieldX } from "lucide-react";
import { cn } from "@/lib/utils";

export type StripStep = { title: string; tech: string; icon: ReactNode };
export type Blocked = { flaggedAt: number[]; stoppedAt: number; note: string };
type Mark = "ok" | "bad";

const HOP = 380; // ms from one stage to the next
const REST = 90; // ms on a stage

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// The numbered stages. When they scroll into view a pulse runs through them once; where the project
// blocks things, a red one follows and stops at the stage that refuses it. Then it all rests.
export default function FlowStrip({ steps, blocked }: { steps: StripStep[]; blocked?: Blocked }) {
  const box = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const run = useRef({ id: 0 }); // raising the id cancels the run in progress
  const [marks, setMarks] = useState<Record<number, Mark>>({});
  const [canReplay, setCanReplay] = useState(false);

  const showEnd = useCallback(() => {
    setMarks(blocked ? Object.fromEntries([...blocked.flaggedAt, blocked.stoppedAt].map((i) => [i, "bad" as const])) : {});
  }, [blocked]);

  const play = useCallback(async () => {
    const id = ++run.current.id;
    const live = () => run.current.id === id;

    const travel = async (last: number, bad: boolean) => {
      setMarks({});
      for (let i = 0; i <= last && live(); i++) {
        const icons = box.current?.querySelectorAll<HTMLElement>("[data-stage]");
        const el = dot.current;
        if (!icons || !el || !box.current) return;
        if (i > 0) {
          // Measured on every hop, so a resize or the phone's vertical layout needs nothing special
          const origin = box.current.getBoundingClientRect();
          const centre = (n: number) => {
            const r = icons[n].getBoundingClientRect();
            return `translate(${r.left - origin.left + r.width / 2 - 5}px, ${r.top - origin.top + r.height / 2 - 5}px)`;
          };
          el.style.backgroundColor = bad ? "#e11d48" : "#0891b2";
          await el.animate(
            [{ transform: centre(i - 1), opacity: 1 }, { transform: centre(i), opacity: 1 }],
            { duration: HOP, easing: "ease-in-out" }
          ).finished.catch(() => {});
          if (!live()) return;
        }
        const flagged = bad && (blocked?.flaggedAt.includes(i) || i === blocked?.stoppedAt);
        if (bad) {
          if (flagged) setMarks((m) => ({ ...m, [i]: "bad" }));
        } else {
          setMarks({ [i]: "ok" });
        }
        await sleep(REST);
      }
    };

    await travel(steps.length - 1, false);
    if (!live()) return;
    if (blocked) {
      await sleep(300);
      if (!live()) return;
      await travel(blocked.stoppedAt, true);
    } else {
      await sleep(400);
    }
    if (live()) showEnd();
  }, [blocked, showEnd, steps.length]);

  useEffect(() => {
    const current = run.current;
    if (reducedMotion()) {
      showEnd();
      return;
    }
    setCanReplay(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        void play();
      },
      { rootMargin: "-25% 0px -25% 0px" }
    );
    if (box.current) observer.observe(box.current);
    return () => {
      observer.disconnect();
      current.id++;
    };
  }, [play, showEnd]);

  return (
    <div ref={box} className="relative rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-8 dark:border-zinc-800 dark:bg-zinc-950">
      {/* Travels above the stage cards and under their icons */}
      <span ref={dot} aria-hidden className="pointer-events-none absolute left-0 top-0 z-10 h-2.5 w-2.5 rounded-full opacity-0" />
      <ol className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-start lg:gap-0">
        {steps.map(({ icon, title, tech }, i) => (
          <li key={title} className="flex flex-col items-center lg:flex-1 lg:flex-row lg:items-start">
            <div className="flex w-full items-center gap-4 rounded-xl border border-zinc-200 bg-white p-3 lg:flex-col lg:gap-2 lg:border-0 lg:bg-transparent lg:p-0 lg:text-center dark:border-zinc-800 dark:bg-black lg:dark:bg-transparent">
              <span data-stage data-mark={marks[i]}
                className={cn(
                  "relative z-20 grid h-12 w-12 shrink-0 place-items-center rounded-2xl border bg-white shadow-sm transition-[border-color,box-shadow] duration-200 dark:bg-zinc-900",
                  !marks[i] && "border-zinc-200 dark:border-zinc-700",
                  marks[i] === "ok" && "border-cyan-600 ring-2 ring-cyan-600/30 dark:border-cyan-400 dark:ring-cyan-400/30",
                  marks[i] === "bad" && "border-rose-600 ring-2 ring-rose-600/30 dark:border-rose-400 dark:ring-rose-400/30"
                )}>
                {icon}
                <span className="bg-gradient-brand absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full text-[10px] font-bold text-white">
                  {i + 1}
                </span>
              </span>
              <div className="lg:px-1">
                <p className="text-sm font-semibold leading-tight">{title}</p>
                <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">{tech}</p>
              </div>
            </div>
            {i < steps.length - 1 && (
              <>
                <ArrowDown aria-hidden className="my-1 h-4 w-4 text-cyan-500 lg:hidden" />
                <ArrowRight aria-hidden className="mt-4 hidden h-4 w-4 shrink-0 text-cyan-500 lg:block" />
              </>
            )}
          </li>
        ))}
      </ol>
      {(blocked || canReplay) && (
        <div className="mt-5 flex flex-col gap-2 border-t border-zinc-200 pt-3 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
          {blocked ? (
            <p className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
              <ShieldX aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-rose-700 dark:text-rose-400" />
              {blocked.note}
            </p>
          ) : <span />}
          {canReplay && (
            <button type="button" onClick={() => void play()}
              className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full text-sm font-semibold text-cyan-800 hover:underline dark:text-cyan-400">
              <RotateCcw aria-hidden className="h-4 w-4" />
              Replay
            </button>
          )}
        </div>
      )}
    </div>
  );
}
