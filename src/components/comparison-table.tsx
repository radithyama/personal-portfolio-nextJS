import type { Project } from "@/data/projects";

type Comparison = NonNullable<Project["comparison"]>;

// This project next to similar tools. A table from sm up; on phones each row stacks into a card,
// with the column name above every value, so nothing hides behind sideways scrolling.
export default function ComparisonTable({ comparison: c }: { comparison: Comparison }) {
  return (
    <section aria-labelledby="comparison" className="mt-20 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-800 dark:text-cyan-400">Comparison</p>
        <h2 id="comparison" className="text-2xl font-semibold tracking-tight sm:text-3xl">{c.title}</h2>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">{c.intro}</p>
      </div>
      <div className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
        <table role="table" className="block w-full text-left text-sm sm:table">
          <thead role="rowgroup" className="sr-only sm:not-sr-only sm:table-header-group">
            <tr role="row" className="bg-zinc-50 dark:bg-zinc-950">
              {["Tool", ...c.columns].map((col) => (
                <th key={col} role="columnheader" scope="col" className="p-4 font-semibold text-zinc-700 dark:text-zinc-300">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup" className="block divide-y divide-zinc-200 sm:table-row-group dark:divide-zinc-800">
            {c.rows.map((r, i) => (
              <tr key={r.name} role="row" className={`block space-y-3 p-4 sm:table-row sm:p-0 ${i === 0 ? "bg-cyan-50 dark:bg-cyan-950/30" : ""}`}>
                <th role="rowheader" scope="row" className="block font-semibold sm:table-cell sm:p-4 sm:align-top">
                  {r.href ? (
                    <a href={r.href} target="_blank" rel="noopener noreferrer" className="underline decoration-zinc-400 underline-offset-4 hover:decoration-current">{r.name}</a>
                  ) : r.name}
                </th>
                {r.cells.map((cell, j) => (
                  <td key={c.columns[j]} role="cell" className="block text-zinc-700 sm:table-cell sm:p-4 sm:align-top dark:text-zinc-300">
                    <span aria-hidden className="block text-xs text-zinc-600 sm:hidden dark:text-zinc-400">{c.columns[j]}</span>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="max-w-3xl space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {c.notes.map((n) => <li key={n}>{n}</li>)}
      </ul>
    </section>
  );
}
