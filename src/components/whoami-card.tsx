import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { satpamScan, snapshot } from "@/data/profile";

// When each part appears, in seconds. All of it is in the page from the start and only revealed by
// CSS (term-* in globals.css), so nothing shifts and it reads whole without motion or scripts.
const WHOAMI = 0.4;
const ROWS = 1.0;
const SCAN = 1.7;
const RESULT = 3.3;

const at = (seconds: number) => ({ "--at": `${seconds.toFixed(2)}s` }) as CSSProperties;

function Command({ text, start, perChar }: { text: string; start: number; perChar: number }) {
  const style = { ...at(start), "--chars": text.length, "--for": `${(text.length * perChar).toFixed(2)}s` } as CSSProperties;
  return (
    <p className="term-line font-mono text-zinc-600 dark:text-zinc-400" style={at(start - 0.2)}>
      <span className="text-emerald-700 dark:text-emerald-400">$</span>{" "}
      <span className="term-type" style={style}>{text}</span>
    </p>
  );
}

// Terminal-style profile snapshot shown beside the hero introduction: who I am, then Satpam at work
export default function WhoamiCard({ className }: { className?: string }) {
  return (
    <div data-ui="terminal" className={cn("enter-late w-full", className)}>
      <div className="bg-gradient-brand rounded-2xl p-px">
        <div className="overflow-hidden rounded-[calc(1rem-1px)] bg-white dark:bg-zinc-950">
          {/* Window chrome */}
          <div className="flex items-center gap-1.5 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
            <span className="h-3 w-3 rounded-full bg-rose-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
            <span className="ml-3 text-xs text-zinc-600 dark:text-zinc-400">radithya@portfolio: ~</span>
          </div>

          <div className="space-y-3 p-5 text-sm">
            <Command text="whoami" start={WHOAMI} perChar={0.07} />
            <dl className="space-y-1.5">
              {snapshot.map(({ key, value }, i) => (
                <div key={key} className="term-line grid grid-cols-[5.5rem_1fr] gap-3" style={at(ROWS + i * 0.08)}>
                  <dt className="text-cyan-800 dark:text-cyan-400">{key}</dt>
                  <dd className="text-zinc-800 dark:text-zinc-200">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="space-y-1.5 border-t border-zinc-200 pt-3 dark:border-zinc-800">
              <Command text={satpamScan.command} start={SCAN} perChar={0.04} />
              <p className="term-line text-zinc-800 dark:text-zinc-200" style={at(RESULT)}>
                <span className="mr-2 font-semibold text-rose-700 dark:text-rose-400">BLOCKED</span>
                <span className="break-words">{satpamScan.blocked}</span>
              </p>
              {satpamScan.reasons.map((reason, i) => (
                <p key={reason} className="term-line flex gap-2 text-zinc-600 dark:text-zinc-400" style={at(RESULT + 0.3 + i * 0.3)}>
                  <span aria-hidden className="text-rose-700 dark:text-rose-400">×</span>
                  {reason}
                </p>
              ))}
              <p className="term-line flex items-center text-zinc-600 dark:text-zinc-400" style={at(RESULT + 1)}>
                {satpamScan.summary}
                <span aria-hidden className="cursor-blink ml-2 inline-block h-4 w-2 bg-cyan-600/70" style={{ animationDelay: `${RESULT + 1}s` }} />
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
