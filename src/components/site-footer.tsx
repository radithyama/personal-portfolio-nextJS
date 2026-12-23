import { ArrowUpRight, FileText, Mail } from "lucide-react";
import CopyEmailButton from "@/components/copy-email-button";
import { buttonVariants } from "@/components/ui/button";
import { cvRequestHref, profile, socials } from "@/data/profile";

const handle = (href: string) => href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// The closing screen on every page: how to reach me, then the site line
export default function SiteFooter() {
  return (
    <footer id="contact" className="closing flex min-h-svh flex-col pb-12 pt-20 md:pb-20 md:pt-24">
      <div className="wrap flex flex-1 flex-col">
      <div className="grid-12 flex-1 content-start items-start gap-y-6 md:gap-y-12">
        <div className="md:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-800 dark:text-cyan-400">Contact</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">
            Hiring for payments or security work? <span className="text-zinc-500 dark:text-zinc-400">Let&apos;s talk.</span>
          </h2>
          <p className="mt-4 max-w-xl text-lg md:mt-6 text-zinc-600 dark:text-zinc-400">
            I&apos;m open to backend, payments and application security roles, and to research collaborations on secure
            software development. Email reaches me fastest.
          </p>
          <div className="mt-6 flex flex-col gap-3 md:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
            <a href={`mailto:${profile.email}`} className={buttonVariants({ variant: "primary" })}>
              <Mail />
              Email me
            </a>
            <a href={cvRequestHref} className={buttonVariants({ variant: "secondary" })}>
              <FileText />
              Ask for my CV
            </a>
            <CopyEmailButton email={profile.email} />
          </div>
        </div>

        <ul className="divide-y divide-zinc-200 md:col-span-6 dark:divide-zinc-800">
          {socials.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer"
                className="group flex min-h-14 items-center gap-4 py-2 md:min-h-20 md:py-4">
                <Icon className="h-7 w-7 shrink-0 text-zinc-800 dark:text-zinc-200" />
                <span className="min-w-0 flex-1">
                  <span className="block text-xl font-semibold">{label}</span>
                  <span className="block truncate text-sm text-zinc-600 dark:text-zinc-400">{handle(href)}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-6 border-t border-zinc-200 pt-4 md:mt-16 md:pt-6 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
        © {new Date().getFullYear()} {profile.name}. Built with Next.js, deployed on Google Cloud via GitHub Actions.
      </p>
      </div>
    </footer>
  );
}
