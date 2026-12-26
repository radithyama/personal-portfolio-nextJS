import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, ExternalLink, Info, Layers, Lightbulb, Mail, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import BrowserFrame from "@/components/browser-frame";
import ComparisonTable from "@/components/comparison-table";
import FlowDiagram from "@/components/flow-diagram";
import ProjectVideo from "@/components/project-video";
import { buttonVariants } from "@/components/ui/button";
import type { Project } from "@/data/projects";
import { toolIcon } from "@/data/tool-icons";

function SideCard({ title, icon: Icon, children }: { title: string; icon: LucideIcon; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-black">
      <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
        <Icon className="h-4 w-4 text-cyan-700 dark:text-cyan-400" />
        {title}
      </h3>
      {children}
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-800 dark:text-cyan-400">{children}</p>;
}

export default function ProjectDetail({
  project: p,
  next,
}: {
  project: Project;
  next: { slug: string; title: string; summary: string };
}) {
  const info = [
    ["Status", p.status],
    ["Type", p.type],
    ["Year", p.year],
    ["Category", p.category],
  ];

  return (
    <article>
      <div data-enter className="wrap pb-20 pt-24">
        <Link href="/#projects"
          className="group -ml-3 mb-8 inline-flex h-11 items-center gap-2 rounded-full px-3 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          All projects
        </Link>

        {/* Header */}
        <header className="enter mb-12 max-w-3xl space-y-5">
          <Eyebrow>{p.category} · {p.year}</Eyebrow>
          <h1 className="text-gradient pb-1 text-4xl font-bold tracking-tight sm:text-5xl">{p.title}</h1>
          <p className="text-lg text-zinc-600 sm:text-xl dark:text-zinc-400">{p.tagline}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            {p.live && (
              <a href={p.live.href} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "primary" })}>
                <ExternalLink />
                {p.live.label}
              </a>
            )}
            {p.source ? (
              <a href={p.source} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "secondary" })}>
                <FaGithub />
                View the source
              </a>
            ) : (
              <Link href="#contact" className={buttonVariants({ variant: p.live ? "secondary" : "primary" })}>
                <Mail />
                Ask me about it
              </Link>
            )}
          </div>
        </header>

        {p.video ? (
          <ProjectVideo video={p.video} priority chapters sizes="(min-width: 1280px) 1216px, 100vw" className="enter-late mb-16" />
        ) : (
          <BrowserFrame src={p.image} alt={`${p.title} screenshot`} priority expandable
            url={p.live?.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            sizes="(min-width: 1024px) 976px, 100vw" className="enter-late mb-16" />
        )}

        {p.metrics && (
          <dl className="mb-16 grid grid-cols-2 divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 lg:grid-cols-4 lg:divide-x dark:divide-zinc-800 dark:border-zinc-800">
            {p.metrics.map((m) => (
              <div key={m.label} className="border-zinc-200 p-5 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0 [&:nth-child(odd)]:border-r lg:[&:nth-child(odd)]:border-r-0 dark:border-zinc-800">
                <dt className="sr-only">{m.label}</dt>
                <dd className="text-gradient text-2xl font-bold tracking-tight sm:text-3xl">{m.value}</dd>
                <dd className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{m.label}</dd>
              </div>
            ))}
          </dl>
        )}

        {/* Body */}
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-12 lg:col-span-2">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">About the project</h2>
              {p.problem && (
                <div className="rounded-2xl border border-cyan-700/30 bg-cyan-50 p-6 dark:bg-cyan-950/30">
                  <h3 className="mb-2 flex items-center gap-2 text-lg font-semibold">
                    <Lightbulb className="h-5 w-5 text-cyan-700 dark:text-cyan-400" />
                    The problem, in plain terms
                  </h3>
                  <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">{p.problem}</p>
                </div>
              )}
              {p.about.map((para) => (
                <p key={para.slice(0, 32)} className="leading-relaxed text-zinc-600 dark:text-zinc-400">{para}</p>
              ))}
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Key features</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 rounded-xl border border-zinc-200 p-4 text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
                    <span className="bg-gradient-brand mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full">
                      <Check className="h-3 w-3 text-white" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {p.highlight && (
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-950">
                <h3 className="mb-3 text-lg font-semibold">{p.highlight.title}</h3>
                {p.highlight.body && <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">{p.highlight.body}</p>}
                {p.highlight.points && (
                  <ul className="mt-3 space-y-2 text-zinc-600 dark:text-zinc-400">
                    {p.highlight.points.map((pt) => (
                      <li key={pt} className="flex gap-2">
                        <span className="bg-gradient-brand mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <aside className="space-y-5">
            <SideCard title="Tech stack" icon={Layers}>
              <ul className="flex flex-wrap gap-2">
                {p.tech.map((t) => {
                  const icon = toolIcon(t);
                  return (
                    <li key={t} className="inline-flex h-8 items-center gap-2 rounded-full border border-zinc-200 px-3 text-sm text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
                      {icon && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={icon.src} alt="" width={16} height={16} loading="lazy"
                          className={`h-4 w-4 object-contain ${icon.ink ? "ic-ink" : ""}`} />
                      )}
                      {t}
                    </li>
                  );
                })}
              </ul>
            </SideCard>
            <SideCard title="Project info" icon={Info}>
              <dl className="space-y-2.5 text-sm">
                {info.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <dt className="text-zinc-600 dark:text-zinc-400">{k}</dt>
                    <dd className="flex items-center gap-1.5 text-right font-medium">
                      {k === "Status" && <span className={`h-2 w-2 rounded-full ${v === "Demo paused" ? "bg-zinc-400" : "bg-emerald-500"}`} />}
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            </SideCard>
            {p.extras?.map((x) => (
              <SideCard key={x.title} title={x.title} icon={Sparkles}>
                {x.body && <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{x.body}</p>}
                {x.points && (
                  <ul className="space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                    {x.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                )}
              </SideCard>
            ))}
          </aside>
        </div>

        {p.flow && (
          <div className="mt-20">
            <FlowDiagram flow={p.flow} />
          </div>
        )}

        {p.safeguards && (
          <section aria-labelledby="safeguards" className="mt-20 space-y-8">
            <div className="space-y-2">
              <Eyebrow>Reliability & security</Eyebrow>
              <h2 id="safeguards" className="text-2xl font-semibold tracking-tight sm:text-3xl">Built to fail safely</h2>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {p.safeguards.map((g) => (
                <li key={g.title} className="h-full rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-black">
                  <h3 className="mb-2 flex items-center gap-2 font-semibold">
                    <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" />
                    {g.title}
                  </h3>
                  <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">{g.body}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {p.comparison && <ComparisonTable comparison={p.comparison} />}

        {p.upkeep && (
          <section aria-labelledby="upkeep" className="mt-20 space-y-8">
            <div className="space-y-2">
              <Eyebrow>Keeping up</Eyebrow>
              <h2 id="upkeep" className="text-2xl font-semibold tracking-tight sm:text-3xl">{p.upkeep.title}</h2>
              <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">{p.upkeep.intro}</p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {p.upkeep.items.map((u) => (
                <li key={u.title} className="h-full rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-black">
                  <h3 className="mb-2 font-semibold">{u.title}</h3>
                  <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">{u.body}</p>
                </li>
              ))}
            </ul>
            {p.upkeep.note && <p className="max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{p.upkeep.note}</p>}
          </section>
        )}

        {p.gallery && (
          <section aria-labelledby="gallery" className="mt-20 space-y-8">
            <div className="space-y-2">
              <Eyebrow>Screenshots</Eyebrow>
              <h2 id="gallery" className="text-2xl font-semibold tracking-tight sm:text-3xl">Inside the app</h2>
            </div>
            <div className="space-y-12">
              {p.gallery.map((g) => (
                <div key={g.title} className="grid items-start gap-6 lg:grid-cols-[1fr_2fr] lg:gap-10">
                  <div className="space-y-2 lg:pt-10">
                    <h3 className="text-lg font-semibold">{g.title}</h3>
                    <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">{g.body}</p>
                  </div>
                  <BrowserFrame src={g.image} alt={`${p.title}: ${g.title}`} expandable sizes="(min-width: 1024px) 640px, 100vw" />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Next project */}
        <Link href={`/projects/${next.slug}`}
          className="group mt-20 flex items-center justify-between gap-6 rounded-2xl border border-zinc-200 p-6 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-zinc-950 sm:p-8 dark:border-zinc-800 dark:hover:border-white">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-400">Next project</p>
            <p className="text-2xl font-semibold tracking-tight">{next.title}</p>
            <p className="text-zinc-600 dark:text-zinc-400">{next.summary}</p>
          </div>
          <span className="bg-gradient-brand grid h-12 w-12 shrink-0 place-items-center rounded-full text-white transition-transform group-hover:translate-x-1">
            <ArrowRight className="h-5 w-5" />
          </span>
        </Link>
      </div>
    </article>
  );
}
