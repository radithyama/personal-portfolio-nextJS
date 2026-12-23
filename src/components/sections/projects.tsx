import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import BrowserFrame from "@/components/browser-frame";
import SectionHeading from "@/components/section-heading";
import { projects } from "@/data/projects";

const host = (href: string) => href.replace(/^https?:\/\//, "").replace(/\/$/, "");

function Title({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <h3 className={className}>
      <span className="underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-current">{children}</span>
      <ArrowUpRight aria-hidden className="ml-1 inline h-5 w-5 align-middle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </h3>
  );
}

export default function Projects() {
  // ULDPulse has its own walkthrough section above this one
  const others = projects.filter((p) => p.slug !== "uldpulse");
  const featured = others.filter((p) => p.featured);
  const rest = others.filter((p) => !p.featured);

  return (
    <section id="more-projects" className="screen-2 border-b border-zinc-200 dark:border-zinc-900">
      <div className="wrap">
        <SectionHeading
          eyebrow="More projects"
          title="Seven more projects, built end to end"
          description="From a serverless forensics pipeline to a guard that stops malicious packages before a build can run them."
        />

        {/* Featured: shown big, screenshot beside the story */}
        <div className="space-y-12">
          {featured.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="group grid-12 items-start gap-y-6">
              <BrowserFrame src={p.image} alt={`${p.title} screenshot`} url={p.live && host(p.live.href)} crop
                sizes="(min-width: 768px) 600px, 100vw" className="md:col-span-6" />
              <div className="space-y-3 md:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-800 dark:text-cyan-400">{p.category} · {p.year}</p>
                <Title className="text-xl font-semibold tracking-tight">{p.title}</Title>
                <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">{p.summary}</p>
                <ul className="hidden flex-wrap gap-2 pt-1 sm:flex">
                  {p.tech.slice(0, 4).map((t) => (
                    <li key={t} className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">{t}</li>
                  ))}
                </ul>
              </div>
            </Link>
          ))}
        </div>

        {/* The rest: thumbnail rows, two by two */}
        <div className="grid-12 mt-12 gap-y-8 sm:mt-16 sm:gap-y-12">
          {rest.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`}
              className="group grid grid-cols-1 items-start gap-4 sm:grid-cols-2 sm:gap-6 md:col-span-12 lg:col-span-6 lg:grid-cols-1">
              <BrowserFrame src={p.image} alt={`${p.title} screenshot`} crop aspect="aspect-[16/10] lg:aspect-[2/1]" className="hidden sm:block"
                sizes="(min-width: 1024px) 600px, (min-width: 640px) 50vw, 100vw" />
              <div className="space-y-1.5">
                <p className="text-xs text-zinc-600 dark:text-zinc-400">{p.category} · {p.year}</p>
                <Title className="text-xl font-semibold tracking-tight">{p.title}</Title>
                <p className="text-zinc-600 dark:text-zinc-400">{p.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
