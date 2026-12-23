import type { IconType } from "react-icons";
import { FaGithub, FaLinkedin, FaMedium } from "react-icons/fa";

export const siteUrl = "https://radithyama.site";

export const profile = {
  name: "Radithya Mirza",
  location: "Jakarta, Indonesia",
  role: "Backend Engineer",
  email: "radithyamirza00@gmail.com",
  currently: "Building Wondr by BNI",
  headline: "Backend engineer in payments, specialising in application security",
  intro:
    "I build the backend behind Wondr by BNI's QRIS, NFC and transfer payments. I also build security tools that block malicious packages and limit what a hijacked AI agent can spend.",
};

// The CV is sent on request, so it is not published on the site
export const cvRequestHref = `mailto:${profile.email}?subject=${encodeURIComponent("CV request")}`;

export const socials: { label: string; href: string; icon: IconType }[] = [
  { label: "GitHub", href: "https://github.com/radithyama", icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/radithya-mirza-aribowo/", icon: FaLinkedin },
  { label: "Medium", href: "https://medium.com/@radithyamirza", icon: FaMedium },
];

export const stats = [
  { value: "4+", label: "Years building production software" },
  { value: "2", label: "National fintech apps: Wondr by BNI, AstraPay" },
  { value: "M.Cyber", label: "Master of Cybersecurity, Monash" },
];

export const about = {
  engineering:
    "I design and run backend services for payments: Java and Spring Boot APIs, Kafka event streams, and containers on Kubernetes across Google Cloud and AWS. I also build the React and Next.js screens and mobile apps that sit on top of them.",
  security:
    "I completed a Master of Cybersecurity at Monash University in December 2026. My research looks at secure software development, especially zero-day exposure and the risk hidden in third-party dependencies, so the systems I ship stay safe after release.",
};

// Tools shown with their real marks; icon files live in public/icons (fetched by taste-skill icons.mjs)
export const techStack: { name: string; icon: string }[] = [
  { name: "Java", icon: "java" },
  { name: "Spring Boot", icon: "spring" },
  { name: "Apache Kafka", icon: "kafka" },
  { name: "PostgreSQL", icon: "postgres" },
  { name: "Node.js", icon: "nodejs" },
  { name: "Next.js", icon: "nextjs" },
  { name: "React", icon: "react" },
  { name: "Docker", icon: "docker" },
  { name: "Kubernetes", icon: "kubernetes" },
  { name: "Google Cloud", icon: "google-cloud" },
  { name: "AWS", icon: "aws" },
  { name: "Jenkins", icon: "jenkins" },
];

export const experience = [
  {
    period: "Jul 2024 – Present",
    role: "Backend Engineer",
    company: "Bank Negara Indonesia",
    description:
      "Developing the Wondr by BNI backend, including QRIS domestic & international transactions, NFC transactions, bill payment, the wealth management system and personal financial insights for customers.",
    tags: ["QRIS", "NFC Payments", "Bill Payment", "Wealth Management"],
  },
  {
    period: "Feb 2022 – Jul 2024",
    role: "Product Engineer",
    company: "AstraPay",
    description:
      "Developed core AstraPay features such as account balance transfer, QRIS domestic transactions, disbursement, bank top-ups via virtual account, an Open API for third-party integrations, and a back-office dashboard for reports & transaction monitoring.",
    tags: ["Transfers", "QRIS", "Disbursement", "Open API"],
  },
  {
    period: "Aug 2021 – Dec 2021",
    role: "Product Engineering Intern",
    company: "AstraPay",
    description:
      "Developed AstraPay's merchant transaction dashboard and contributed to the administration process while acquiring a public license from the national regulator.",
    tags: ["Merchant Dashboard", "Licensing"],
  },
];

export const education = [
  { period: "2024 – 2026", degree: "Master of Cybersecurity", school: "Monash University", detail: "GPA 3.375 / 4.00" },
  { period: "2020 – 2024", degree: "Bachelor of Science, Computer Science", school: "BINUS University", detail: "GPA 3.64 / 4.00" },
];

// Key facts shown in the hero's "whoami" card
export const snapshot: { key: string; value: string }[] = [
  { key: "role", value: "Backend Engineer @ BNI" },
  { key: "builds", value: "Payments: QRIS, NFC, transfers" },
  { key: "stack", value: "Java · Spring Boot · Kafka" },
  { key: "ships_on", value: "Docker · K8s · GCP · AWS" },
  { key: "degree", value: "M. Cybersecurity, Monash (2026)" },
  { key: "research", value: "Secure SDLC · dependency risk" },
];

// Shortened from Satpam's real output for a harmless copy of the fake Jackson library
export const satpamScan = {
  command: "satpam run -- mvn compile",
  blocked: "org.fasterxml.jackson.core:jackson-databind:2.20.1",
  reasons: ["Name imitates a well-known package", "Downloads and runs a program by itself"],
  summary: "1 blocked, 0 with warnings.",
};

// Published work that features me, newest first
export const featured: {
  publisher: string;
  year: string;
  title: string;
  program: string;
  cohort: string;
  role: string[];
  report: { label: string; href: string };
  links: { label: string; href: string }[];
}[] = [
  {
    publisher: "Tidalic Research",
    year: "2026",
    title: "Designing for student time: Scaffolding creativity and critical thinking in the age of AI",
    program: "TeaMWork 2026 virtual internship by Monash University and the University of Warwick, launched at Bett Asia",
    cohort: "7 contributors from Australia, Indonesia, Malaysia and the UK",
    role: [
      "Researched how students plan, save and come back to their study work, to shape Tidalic's product features",
      "Turned the problems we found into solution concepts for remote participation and learning alongside AI",
      "Created prototypes of those concepts for the report",
    ],
    report: { label: "Read the report", href: "https://www.tidalic.com/tidalic-teamwork-2026-report.pdf" },
    links: [
      { label: "Tidalic research page", href: "https://www.tidalic.com/research/" },
      { label: "Launch post on LinkedIn", href: "https://lnkd.in/p/givYYKx4" },
    ],
  },
];
