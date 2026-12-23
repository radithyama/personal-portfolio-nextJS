import FlowStrip from "@/components/flow-strip";
import type { Project } from "@/data/projects";

type Flow = NonNullable<Project["flow"]>;

// Pipeline diagram: a compact strip of numbered stages (horizontal on desktop,
// vertical on mobile) followed by a plain-language explanation of each stage.
export default function FlowDiagram({ flow }: { flow: Flow }) {
  const { steps } = flow;
  return (
    <section aria-labelledby="how-it-works" className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-800 dark:text-cyan-400">How it works</p>
        <h2 id="how-it-works" className="text-2xl font-semibold tracking-tight sm:text-3xl">{flow.title}</h2>
        {flow.intro && <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">{flow.intro}</p>}
      </div>

      <FlowStrip blocked={flow.blocked}
        steps={steps.map(({ icon: Icon, title, tech }) => ({
          title,
          tech,
          icon: <Icon className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />,
        }))} />

      {/* Step-by-step explanation */}
      <ol className="grid gap-4 sm:grid-cols-2">
        {steps.map(({ icon: Icon, title, body }, i) => (
          <li key={title}>
          <div className="flex h-full gap-4 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
            <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-zinc-200 dark:border-zinc-800">
              <Icon className="h-5 w-5 text-cyan-700 dark:text-cyan-400" />
              <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-zinc-100 text-[10px] font-semibold text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">{i + 1}</span>
            </span>
            <div>
              <p className="font-semibold">{title}</p>
              <p className="mt-1 leading-relaxed text-zinc-600 dark:text-zinc-400">{body}</p>
            </div>
          </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
