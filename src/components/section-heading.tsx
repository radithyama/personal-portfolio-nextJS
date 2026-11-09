export default function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
}) {
  return (
    <div className="mb-8 space-y-3">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-800 dark:text-cyan-400">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {description && <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">{description}</p>}
    </div>
  );
}
