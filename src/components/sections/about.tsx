import { ArrowUpRight, Code2, ShieldCheck } from "lucide-react";
import SectionHeading from "@/components/section-heading";
import { about, socials, techStack } from "@/data/profile";

const medium = socials.find((s) => s.label === "Medium")!;

const pillars = [
  { icon: Code2, title: "Software engineering", body: about.engineering, iconColor: "text-cyan-700 dark:text-cyan-400" },
  { icon: ShieldCheck, title: "Cybersecurity research", body: about.security, iconColor: "text-emerald-700 dark:text-emerald-400" },
];

export default function About() {
  return (
    <section id="about" className="screen screen-2-phone border-y border-zinc-200 bg-zinc-50 dark:border-zinc-900 dark:bg-zinc-950">
      <div className="wrap">
        <SectionHeading eyebrow="About" title="Backend engineering, backed by security research" />

        <div className="grid-12">
          {pillars.map(({ icon: Icon, title, body, iconColor }) => (
            <div key={title} className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-6 md:col-span-6 lg:p-8 dark:border-zinc-800 dark:bg-black">
              <span className="inline-grid h-11 w-11 place-items-center rounded-xl border border-zinc-200 dark:border-zinc-800">
                <Icon className={`h-5 w-5 ${iconColor}`} />
              </span>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">{body}</p>
              {title === "Cybersecurity research" && (
                <a href={medium.href} target="_blank" rel="noopener noreferrer"
                  className="group inline-flex h-11 items-center gap-1 font-semibold text-cyan-800 underline decoration-transparent underline-offset-4 hover:decoration-current dark:text-cyan-400">
                  Read my writing on Medium
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}
            </div>
          ))}
        </div>

        <h3 className="mb-4 mt-10 text-xl font-semibold">Java, Kafka and the rest of my stack</h3>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {techStack.map(({ name, icon }) => (
            <li key={name}
              className="flex h-14 items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-800 dark:border-zinc-800 dark:bg-black dark:text-zinc-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/icons/${icon}.svg`} alt="" width={24} height={24} loading="lazy"
                className={`h-6 w-6 shrink-0 object-contain ${["kafka", "nextjs"].includes(icon) ? "ic-ink" : ""}`} />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
