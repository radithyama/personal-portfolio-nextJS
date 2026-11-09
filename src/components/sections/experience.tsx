import { Building2, GraduationCap, Landmark, QrCode, Server, Smartphone, Store } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import SectionHeading from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { education, experience, socials } from "@/data/profile";

// The path of one QRIS payment through the system I work on, drawn as a still diagram
const paymentFlow = [
  { icon: QrCode, label: "QR scan", detail: "The customer scans a merchant's QRIS code" },
  { icon: Smartphone, label: "Wondr by BNI app", detail: "Sends the payment request" },
  { icon: Server, label: "BNI backend", detail: "Validates the request and debits the account" },
  { icon: Landmark, label: "QRIS switch", detail: "Routes the payment to the merchant's bank" },
  { icon: Store, label: "Merchant", detail: "Gets the confirmation in seconds" },
];

const linkedin = socials.find((s) => s.label === "LinkedIn")!;

export default function Experience() {
  return (
    <section id="experience" className="screen screen-2-phone">
      <div className="wrap">
        <SectionHeading eyebrow="Experience" title="Payments at BNI and AstraPay" />

        <div className="grid-12 items-start gap-y-10">
          <div className="md:col-span-6">
          <ol className="space-y-6 md:space-y-5 lg:space-y-6">
            {experience.map((job) => (
              <li key={`${job.company}-${job.role}`}>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{job.period}</p>
                <h3 className="mt-1 text-xl font-semibold">
                  {job.role} <span className="font-medium text-cyan-800 dark:text-cyan-400">· {job.company}</span>
                </h3>
                <p className="mt-2 leading-relaxed text-zinc-600 dark:text-zinc-400">{job.description}</p>
              </li>
            ))}
          </ol>
          </div>

          <div className="space-y-6 md:col-span-6">
          <figure role="img" aria-label="How a QRIS payment moves through Wondr by BNI: QR scan, Wondr app, BNI backend, QRIS switch, merchant"
            className="md:rounded-2xl md:border md:border-zinc-200 md:bg-zinc-50 md:p-5 md:dark:border-zinc-800 md:dark:bg-zinc-950">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-400">One QRIS payment in Wondr</p>
            <ol className="relative space-y-3 before:absolute before:bottom-6 before:right-[1.375rem] before:top-6 before:w-px before:bg-cyan-700/40 md:before:left-[1.375rem] md:before:right-auto">
              {paymentFlow.map(({ icon: Icon, label, detail }) => (
                <li key={label} className="relative flex items-center justify-between gap-4 md:flex-row-reverse md:justify-end">
                  <span>
                    <span className="block font-semibold leading-tight">{label}</span>
                    <span className="block text-sm text-zinc-600 md:hidden lg:block dark:text-zinc-400">{detail}</span>
                  </span>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-black">
                    <Icon className="h-5 w-5 text-cyan-700 dark:text-cyan-400" />
                  </span>
                </li>
              ))}
            </ol>
          </figure>
          <div className="grid gap-6 sm:grid-cols-2">
            {education.map((e) => (
              <div key={e.school}>
                {e.school.includes("Monash")
                  ? <GraduationCap className="mb-2 h-6 w-6 text-emerald-700 dark:text-emerald-400" />
                  : <Building2 className="mb-2 h-6 w-6 text-cyan-700 dark:text-cyan-400" />}
                <h3 className="text-xl font-semibold leading-snug">{e.school}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{e.degree.replace("Bachelor of Science, ", "BSc ")}, {e.period}{e.detail ? `, ${e.detail.replace(/ \/ /, "\u00a0/\u00a0")}` : ""}</p>
              </div>
            ))}
          </div>
          <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "secondary" })}>
            <FaLinkedin />
            See my full history
          </a>
          </div>
        </div>

      </div>
    </section>
  );
}
