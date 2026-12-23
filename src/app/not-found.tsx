import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="hero">
      <div className="wrap space-y-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-800 dark:text-cyan-400">404</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">This page doesn&apos;t exist</h1>
        <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
          The link may be old or mistyped. My projects and contact details are on the home page.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/" className={buttonVariants({ variant: "primary" })}>
            <Home />
            Go to the home page
          </Link>
          <Link href="/#projects" className={buttonVariants({ variant: "secondary" })}>
            See my projects
            <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
