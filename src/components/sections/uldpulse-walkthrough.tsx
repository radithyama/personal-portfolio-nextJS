import uldpulseOps from "@/assets/images/projects/uldpulse-operations.png";
import uldpulseNetwork from "@/assets/images/projects/uldpulse-network.png";
import uldpulseSoc from "@/assets/images/projects/uldpulse-soc.png";

// The page's dealt moment (taste-skill pinned-chapters, public/moments): ULDPulse told in three steps
// beside one frame. moments.js moves the figures into the frame while the section is held, so React
// renders this markup once as HTML and never reconciles it.
const steps = [
  {
    title: "A scan lands in the warehouse",
    body: "A scanner sends the container's id, weight and position to the Go ingest API, which answers only once the scan is durable.",
    image: uldpulseOps,
    alt: "ULDPulse operations floor: every container's position in the warehouse",
  },
  {
    title: "Kafka carries it to the live map",
    body: "Six partitions keep each container's scans in order, and the network map shows aircraft and their loads between hubs with live ETAs.",
    image: uldpulseNetwork,
    alt: "ULDPulse flight network map with aircraft between airports",
  },
  {
    title: "Security watches every event",
    body: "Each service logs structured events, and the SOC console groups alerts by rule with triage actions and an audit trail.",
    image: uldpulseSoc,
    alt: "ULDPulse SOC console listing security alerts by rule family",
  },
];

// next/image's optimizer, called directly because this markup is plain HTML
const opt = (src: string, w: number) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

const html = `
  <div class="mo-pc__text">
    <div class="space-y-3">
      <p class="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-800 dark:text-cyan-400">Projects · ULDPulse</p>
      <h2 id="uldpulse-h" class="text-3xl font-semibold tracking-tight sm:text-4xl">How a scan travels through ULDPulse</h2>
      <a href="/projects/uldpulse" class="group inline-flex h-11 items-center gap-1 font-semibold text-cyan-800 underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current dark:text-cyan-400">Read the ULDPulse case study <span aria-hidden="true" class="transition-transform group-hover:translate-x-0.5">→</span></a>
    </div>
    <ol class="mo-pc__steps">
      ${steps
        .map(
          (s) => `<li class="mo-pc__step">
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.body)}</p>
        <figure class="mo-pc__visual"><img src="${opt(s.image.src, 1080)}" srcset="${[640, 828, 1080, 1200].map((w) => `${opt(s.image.src, w)} ${w}w`).join(", ")}" sizes="(min-width: 1024px) 600px, (min-width: 640px) 80vw, 100vw" alt="${esc(s.alt)}" width="${s.image.width}" height="${s.image.height}" loading="lazy" decoding="async" data-zoom data-zoom-tap data-zoom-src="${opt(s.image.src, 1920)}" data-zoom-width="${s.image.width}" data-zoom-height="${s.image.height}" style="cursor: zoom-in"></figure>
      </li>`
        )
        .join("")}
    </ol>
  </div>
  <div class="mo-pc__visuals frame"></div>`;

export default function UldpulseWalkthrough() {
  return (
    <section id="uldpulse" data-moment="pinned-chapters" aria-labelledby="uldpulse-h"
      className="walkthrough border-t border-zinc-200 bg-zinc-50 pb-16 pt-20 md:pb-20 md:pt-24 dark:border-zinc-900 dark:bg-zinc-950">
      <div className="wrap mo-pc__grid" dangerouslySetInnerHTML={{ __html: html }} />
    </section>
  );
}
