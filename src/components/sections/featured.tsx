import { ArrowUpRight, FileText } from "lucide-react";
import SectionHeading from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { featured } from "@/data/profile";

// Published work that credits me: the story on the left, the publication itself on the right
export default function Featured() {
  return (
    <section id="featured" className="screen screen-2-phone border-b border-zinc-200 bg-zinc-50 dark:border-zinc-900 dark:bg-zinc-950">
      <div className="wrap">
        <SectionHeading
          eyebrow="Featured work"
          title="Credited in Tidalic's research on student time"
          description="Product research I did with Tidalic during a Monash University and University of Warwick internship, published as a report."
        />

        {featured.map((f) => (
          <div key={f.title} className="grid-12 items-start gap-y-10">
            <div className="space-y-5 md:col-span-6">
              <div className="space-y-2">
                <h3 className="text-xl font-semibold leading-snug">{f.title}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{f.program}.</p>
              </div>
              <ul className="space-y-3">
                {f.role.map((r) => (
                  <li key={r} className="flex gap-3 text-zinc-700 dark:text-zinc-300">
                    <span className="bg-gradient-brand mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" />
                    {r}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                <a href={f.report.href} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "secondary" })}>
                  <FileText />
                  {f.report.label}
                </a>
                {f.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer"
                    className="group inline-flex h-11 items-center gap-1 text-sm font-semibold text-cyan-800 underline decoration-transparent underline-offset-4 hover:decoration-current dark:text-cyan-400">
                    {l.label}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ))}
              </div>
            </div>

            {/* The publication, drawn as its title page; opens the PDF */}
            <a href={f.report.href} target="_blank" rel="noopener noreferrer" data-ui="document"
              aria-label={`${f.report.label}: ${f.title} (PDF)`}
              className="group block md:col-span-6">
              <div className="flex aspect-[3/4] flex-col md:aspect-[4/3] justify-between rounded-2xl border border-zinc-200 bg-white p-8 transition-transform duration-200 group-hover:-translate-y-0.5 sm:p-10 dark:border-zinc-800 dark:bg-black">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-800 dark:text-cyan-400">{f.publisher} · {f.year}</p>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/icons/pdf.svg" alt="" width={32} height={32} className="h-8 w-8" />
                </div>
                <p className="text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{f.title}</p>
                <div className="border-t border-zinc-200 pt-4 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
                  <p>TeaMWork 2026 · Monash University × University of Warwick</p>
                  <p>{f.cohort}</p>
                </div>
              </div>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
