import { ArrowUpRight } from "lucide-react";

// A project's name inside a card link (the link carries the `group` class)
export default function ProjectTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-xl font-semibold tracking-tight">
      <span className="underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-current">{children}</span>
      <ArrowUpRight aria-hidden className="ml-1 inline h-5 w-5 align-middle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </h3>
  );
}
