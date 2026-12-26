import Link from "next/link";
import { ArrowRight, GitMerge, ListChecks, WifiOff } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import ProjectVideo from "@/components/project-video";
import SectionHeading from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { getProject } from "@/data/projects";

const points = [
  { icon: WifiOff, title: "Works without a connection", body: "Messages, tasks and search live in SQLite on your own computer." },
  { icon: GitMerge, title: "Merges instead of overwriting", body: "Two people can edit one task while apart, and both changes survive." },
  { icon: ListChecks, title: "Turns promises into tasks", body: "“I'll send it by Friday” becomes a task once someone accepts it." },
];

// Sambung on one screen: the film first, because it shows in seconds what the text can only claim
export default function SambungShowcase() {
  const sambung = getProject("sambung")!;
  return (
    <section id="sambung" className="screen border-t border-zinc-200 dark:border-zinc-900">
      <div className="wrap">
        <SectionHeading
          eyebrow="Desktop app"
          title="Sambung: team chat that survives a lost connection"
          description="An offline-first Electron app, filmed on Windows. Watch two teammates edit the same task while one of them is offline."
        />
        <div className="grid-12 items-start gap-y-8">
          <ProjectVideo video={sambung.video!} sizes="(min-width: 768px) 800px, 100vw" className="md:col-span-8" />
          <div className="space-y-6 md:col-span-4">
            <ul className="space-y-5">
              {points.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex gap-3">
                  <Icon aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-cyan-700 dark:text-cyan-400" />
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="text-zinc-600 dark:text-zinc-400">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Electron · React · TypeScript · SQLite · WebSockets</p>
            <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap">
              <Link href="/projects/sambung" className={buttonVariants({ variant: "primary" })}>
                See how it works
                <ArrowRight />
              </Link>
              <a href={sambung.source} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "secondary" })}>
                <FaGithub />
                View the source
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
