import Link from "next/link";
import { ArrowRight, FileText, Mail, MapPin } from "lucide-react";
import WhoamiCard from "@/components/whoami-card";
import { buttonVariants } from "@/components/ui/button";
import { cvRequestHref, profile, socials, stats } from "@/data/profile";

export default function Hero() {
  return (
    <section id="top" data-enter className="hero">
      <div className="wrap py-5 md:py-10">
       <div className="hero-text grid-12 items-start gap-y-10">
        <div className="enter space-y-5 md:col-span-6 md:space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800 dark:text-emerald-400">
            Now {profile.currently.charAt(0).toLowerCase() + profile.currently.slice(1)}
          </p>

          <div className="space-y-3">
            <h1 className="font-bold tracking-tight">
              <span className="text-gradient block pb-1 text-5xl sm:text-6xl">{profile.name}</span>
              <span className="mt-2 block text-2xl font-semibold leading-snug text-zinc-950 sm:text-3xl dark:text-white">
                {profile.headline}
              </span>
            </h1>
            <p className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400">
              <MapPin className="h-4 w-4" />
              {profile.location}
            </p>
          </div>

          <p className="max-w-xl text-zinc-600 dark:text-zinc-400">{profile.intro}</p>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a href={`mailto:${profile.email}`} className={buttonVariants({ variant: "primary" })}>
              <Mail />
              Email me
            </a>
            <Link href="/#projects" className={buttonVariants({ variant: "secondary" })}>
              See my projects
              <ArrowRight />
            </Link>
            <a href={cvRequestHref} className={buttonVariants({ variant: "secondary" })}>
              <FileText />
              Ask for my CV
            </a>
            <div className="flex items-center">
              {socials.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className={buttonVariants({ variant: "icon" })}>
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <WhoamiCard className="hidden md:col-span-6 md:block" />
       </div>

        {/* Stats */}
        <dl className="enter-late grid-12 mt-8 gap-y-3 md:mt-10">
          {stats.map((s) => (
            <div key={s.label} className="flex min-w-0 items-center gap-3 rounded-2xl border border-zinc-200 px-4 py-3 md:col-span-4 md:flex-col md:items-start md:gap-0.5 md:py-2 lg:flex-row lg:items-center lg:gap-3 lg:py-3 dark:border-zinc-800">
              <dt className="text-gradient shrink-0 text-2xl font-bold tracking-tight">{s.value}</dt>
              <dd className="text-sm leading-snug text-zinc-600 dark:text-zinc-400">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
