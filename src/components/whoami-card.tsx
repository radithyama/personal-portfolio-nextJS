import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { snapshot } from "@/data/profile";

// Terminal-style profile snapshot shown beside the hero introduction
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

          <div className="space-y-4 p-5 text-sm">
            <p className="text-zinc-600 dark:text-zinc-400">
              <span className="text-emerald-700 dark:text-emerald-400">$</span> whoami
            </p>

            <dl className="space-y-2">
              {snapshot.map(({ key, value }) => (
                <div key={key} className="grid grid-cols-[5.5rem_1fr] gap-3">
                  <dt className="text-cyan-800 dark:text-cyan-400">{key}</dt>
                  <dd className="text-zinc-800 dark:text-zinc-200">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="flex items-center gap-2 border-t border-zinc-200 pt-4 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>Secure by default · open to collaborations</span>
              <span aria-hidden className="cursor-blink ml-auto inline-block h-4 w-2 bg-cyan-600/70" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
