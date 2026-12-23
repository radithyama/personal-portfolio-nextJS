import Link from "next/link";
import BrowserFrame from "@/components/browser-frame";
import ProjectTitle from "@/components/project-title";
import SectionHeading from "@/components/section-heading";
import { securityProjects } from "@/data/projects";

// The security work, side by side on one screen right after the hero
export default function SecurityProjects() {
  return (
    <section id="projects" className="screen border-t border-zinc-200 dark:border-zinc-900">
      <div className="wrap">
        <SectionHeading
          eyebrow="Security projects"
          title="Built to stop attacks on code and money"
          description="A guard against malicious packages, a gateway that limits hijacked AI agents, and a memory forensics pipeline."
        />

        <div className="grid-12 gap-y-10">
          {securityProjects.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="group block space-y-4 md:col-span-4">
              <div data-scan className="relative overflow-hidden rounded-xl">
                <BrowserFrame src={p.image} alt={`${p.title} screenshot`} crop
                  sizes="(min-width: 768px) 400px, 100vw" />
                <span aria-hidden className="scan-line" />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-800 dark:text-cyan-400">{p.category}</p>
                <ProjectTitle>{p.title}</ProjectTitle>
                <p className="text-zinc-600 dark:text-zinc-400">{p.summary}</p>
                <ul className="flex flex-wrap gap-2 pt-1">
                  {p.tech.slice(0, 3).map((t) => (
                    <li key={t} className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">{t}</li>
                  ))}
                </ul>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
