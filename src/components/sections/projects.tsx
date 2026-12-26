import Link from "next/link";
import BrowserFrame from "@/components/browser-frame";
import ProjectTitle from "@/components/project-title";
import SectionHeading from "@/components/section-heading";
import { earlierProjects, otherProjects } from "@/data/projects";

// Everything that is neither security work (its own section, after the hero) nor Sambung nor ULDPulse
export default function Projects() {
  return (
    <section id="more-projects" className="screen border-b border-zinc-200 dark:border-zinc-900">
      <div className="wrap">
        <SectionHeading eyebrow="More projects" title="Web apps for travel and giving" />

        <div className="grid-12 gap-y-10">
          {otherProjects.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="group block space-y-4 md:col-span-6">
              <BrowserFrame src={p.image} alt={`${p.title} screenshot`} crop aspect="aspect-[16/10] lg:aspect-[2/1]"
                sizes="(min-width: 768px) 600px, 100vw" />
              <div className="space-y-1.5">
                <p className="text-xs text-zinc-600 dark:text-zinc-400">{p.category} · {p.year}</p>
                <ProjectTitle>{p.title}</ProjectTitle>
                <p className="text-zinc-600 dark:text-zinc-400">{p.summary}</p>
              </div>
            </Link>
          ))}
        </div>

        <h3 className="mb-2 mt-12 text-sm font-semibold text-zinc-600 dark:text-zinc-400">Earlier work</h3>
        <ul className="divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {earlierProjects.map((p) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}`} className="group flex min-h-14 flex-col justify-center gap-x-6 py-3 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-semibold underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-current">{p.title}</span>
                <span className="text-sm text-zinc-600 dark:text-zinc-400">{p.category} · {p.year}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
