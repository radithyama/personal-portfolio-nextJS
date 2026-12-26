import type { StaticImageData } from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  AppWindow, Boxes, CalendarDays, Cloud, Cpu, Database, FileSearch, FileSignature, Fingerprint, Gauge, GitMerge, KeyRound, Landmark, LayoutDashboard, ListTree,
  Map as MapIcon, PackageOpen, Radio, Route, ScanLine, ScrollText, Send, Server, ShieldCheck, ShieldX, Sparkles, Terminal, Upload, UserCheck,
} from "lucide-react";
import sambungIndonesian from "@/assets/images/projects/sambung-indonesian.png";
import sambungOffline from "@/assets/images/projects/sambung-offline.png";
import sambungPoster from "@/assets/images/projects/sambung-poster.png";
import sambungSearch from "@/assets/images/projects/sambung-search.png";
import uldpulseOps from "@/assets/images/projects/uldpulse-operations.png";
import uldpulseNetwork from "@/assets/images/projects/uldpulse-network.png";
import uldpulseSoc from "@/assets/images/projects/uldpulse-soc.png";
import forensicsResults from "@/assets/images/projects/forensics-results.png";
import forensicsSimulation from "@/assets/images/projects/forensics-simulation.png";
import planit from "@/assets/images/projects/planit.png";
import planitForm from "@/assets/images/projects/planit-form.png";
import planitPreferences from "@/assets/images/projects/planit-preferences.png";
import planitTrips from "@/assets/images/projects/planit-trips.png";
import musawarah from "@/assets/images/projects/musawarah.png";
import shinyapp from "@/assets/images/projects/shiny-app.png";
import snakeGame from "@/assets/images/projects/snake-game.png";
import agentGatewayAttacks from "@/assets/images/projects/agent-gateway-attacks.png";
import agentGatewayLimits from "@/assets/images/projects/agent-gateway-limits.png";
import agentGatewayAudit from "@/assets/images/projects/agent-gateway-audit.png";
import satpamMaven from "@/assets/images/projects/satpam-maven.png";
import satpamNpmWorm from "@/assets/images/projects/satpam-npm-worm.png";
import satpamHiddenCode from "@/assets/images/projects/satpam-hidden-code.png";

/** Something the project refuses: the stages (from 0) that flag it and the one that stops it */
type FlowBlocked = { flaggedAt: number[]; stoppedAt: number; note: string };

/** A demo film in public/videos. Chapter times are in seconds. */
export type ProjectVideo = {
  src: string;
  poster: StaticImageData;
  title: string;
  length: string;
  chapters: { at: number; label: string }[];
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  image: StaticImageData;
  /** Shown at the top of the project page in place of the image */
  video?: ProjectVideo;
  category: string;
  type: string;
  year: string;
  status: string;
  tech: string[];
  /** Leave out until there is a public address; the page then leads with "Ask me about it" */
  live?: { label: string; href: string };
  source?: string;
  about: string[];
  features: string[];
  highlight?: { title: string; body?: string; points?: string[] };
  extras?: { title: string; body?: string; points?: string[] }[];
  /** Plain-language framing of the problem, for non-technical readers */
  problem?: string;
  metrics?: { value: string; label: string }[];
  /** Step-by-step data flow, rendered as a diagram */
  flow?: { title: string; intro?: string; steps: { icon: LucideIcon; title: string; tech: string; body: string }[]; blocked?: FlowBlocked };
  safeguards?: { title: string; body: string }[];
  /** Table against similar tools; the first row is this project and is highlighted */
  comparison?: {
    title: string;
    intro: string;
    columns: string[];
    rows: { name: string; href?: string; cells: string[] }[];
    notes: string[];
  };
  /** How the project keeps up with a changing threat */
  upkeep?: { title: string; intro: string; items: { title: string; body: string }[]; note?: string };
  gallery?: { image: StaticImageData; title: string; body: string }[];
};

export const projects: Project[] = [
  {
    slug: "sambung",
    title: "Sambung",
    tagline:
      "Offline-first desktop team chat: keep working without a connection, merge cleanly when you're back, and turn promises into tasks.",
    summary:
      "A desktop chat app that works offline, merges two people's edits to the same task, and suggests tasks from what the team says.",
    image: sambungOffline,
    video: {
      src: "/videos/sambung-demo.mp4",
      poster: sambungPoster,
      title: "Sambung demo, two teammates in a sprint",
      length: "1:22",
      chapters: [
        { at: 3, label: "A sprint check-in between two people" },
        { at: 17, label: "The app spots a task, its owner and its deadline" },
        { at: 24, label: "Budi loses his connection and keeps working" },
        { at: 32, label: "Both of them edit the same task" },
        { at: 42, label: "Back online: both changes survive" },
        { at: 52, label: "A task found in Indonesian" },
        { at: 60, label: "Searching every message" },
        { at: 67, label: "Language, dark mode and text size" },
      ],
    },
    category: "Desktop · Offline-first",
    type: "Desktop App / Real-time Server",
    year: "2026",
    status: "Open source",
    tech: ["Electron", "React", "TypeScript", "SQLite", "WebSockets", "Node.js", "Fastify", "PostgreSQL", "Playwright", "GitHub Actions"],
    source: "https://github.com/radithyama/sambung",
    problem:
      "Chat apps assume you are always connected. On a train or a weak office network, messages hang, edits get lost, and two people changing the same thing overwrite each other. And when someone writes “I'll send it by Friday”, that promise scrolls away and nobody tracks it. Sambung, Indonesian for “connect”, keeps working through all of that.",
    about: [
      "Sambung is a desktop chat app built with Electron, React and TypeScript, with its own real-time server. Everything you read and write lives in a SQLite database on your computer first, so opening a conversation, searching and editing never wait for the network.",
      "Changes made offline wait in a queue and are sent in order when the connection returns. If two people changed the same task in the meantime, each field merges on its own: one person's new title and the other's new deadline are both kept.",
      "A background worker reads new messages in English and Indonesian and suggests a task with an owner and a due date. It never creates one by itself. Someone always has to accept.",
    ],
    metrics: [
      { value: "3 ms", label: "To search 100,000 messages in the local database" },
      { value: "200", label: "Shuffled edit histories in one test, all merging to the same result" },
      { value: "75", label: "Automated tests, 11 of them driving the real app" },
      { value: "2", label: "Systems the app is tested on with every push: Windows and Linux" },
    ],
    flow: {
      title: "How a message survives a lost connection",
      intro: "Every change takes the same path, online or offline. Without a connection it simply waits at step three.",
      steps: [
        { icon: AppWindow, title: "Interface", tech: "React · sandboxed", body: "The screen has no access to files or the network. It asks the main process for everything through a small, typed bridge." },
        { icon: Database, title: "Local database", tech: "SQLite", body: "The change and the instruction to send it are saved in one transaction, so neither can exist without the other. The screen updates at once." },
        { icon: ListTree, title: "Outbox", tech: "Sync engine", body: "Waiting changes are sent in order when there is a connection. Each has its own id, so sending one twice after a dropped connection does no harm." },
        { icon: Server, title: "Server", tech: "Fastify · WebSockets", body: "Checks who you are and which channels you belong to, then applies each change once." },
        { icon: ScrollText, title: "Event log", tech: "PostgreSQL", body: "Every change gets the next number in one ordered log. Each app remembers the last number it saw and asks for the rest." },
        { icon: GitMerge, title: "Merge", tech: "CRDT", body: "Every field of a task remembers when it was last changed. All copies end up the same, in whatever order the edits arrive." },
      ],
    },
    safeguards: [
      { title: "Nothing written is lost", body: "Unsent messages survive closing the app. If the server refuses one, it stays on screen with its text and a choice to try again or remove it." },
      { title: "A locked-down desktop app", body: "The interface runs in a sandbox under a strict content security policy. The main process checks where every call came from and what is in it, and the sign-in token is encrypted with the system's own key store." },
      { title: "AI that only suggests", body: "Chat text reaches the model as data, never as instructions. Its answer is validated, it can't assign people outside the channel, and chat carries on if it fails. Without an API key, built-in rules do the job." },
      { title: "Wrong clocks can't win", body: "The app corrects for a computer whose clock is off, and the server refuses edits dated in the future, which would otherwise beat every later change." },
    ],
    features: [
      "Live messages, typing and who's online",
      "Full-text search that works offline",
      "Suggested tasks with owner and due date",
      "Notifications and links to a message",
      "English and Indonesian, four text sizes, dark mode",
      "Full keyboard use and automated WCAG 2.2 AA checks",
    ],
    highlight: {
      title: "What it can't do yet",
      points: [
        "Signing up, managing channels and sending files aren't built. It comes with sample people to try.",
        "The local database isn't encrypted, and messages aren't end-to-end encrypted.",
        "The built-in task rules reach 95% precision and 87% recall on 50 labelled messages. They were written with those messages in view, so real conversations will score lower.",
        "The installer isn't code-signed, and macOS is untested.",
      ],
    },
    gallery: [
      { image: sambungOffline, title: "Working offline", body: "Unsent messages hang on a dashed thread, so you can always tell what has been sent. The yellow card is a suggested task." },
      { image: sambungIndonesian, title: "Indonesian and dark mode", body: "The whole interface is translated. The colours come from indigo and turmeric, the dyes of Javanese batik." },
      { image: sambungSearch, title: "Search", body: "Results appear while you type, from the copy on your own computer." },
    ],
    extras: [
      {
        title: "Try it yourself",
        body: "Clone the repository and follow the README. It needs only Node.js, and opens as two different people side by side.",
      },
    ],
  },
  {
    slug: "uldpulse",
    title: "ULDPulse",
    tagline:
      "Real-time air-cargo tracking: event-driven Go microservices with chaos-tested delivery and SOC-ready security telemetry.",
    summary:
      "Tracks every air-cargo container live, from warehouse scan to aircraft hold, and loses zero data through a Kafka outage.",
    image: uldpulseNetwork,
    category: "Real-time Systems · Security",
    type: "Distributed System / Web App",
    year: "2026",
    status: "Live",
    tech: ["Go", "Apache Kafka", "PostgreSQL", "Redis", "WebSockets", "Next.js", "Auth.js", "Docker", "Google Cloud", "GitHub Actions"],
    live: { label: "Try the live demo", href: "https://uldpulse.radithyama.site" },
    source: "https://github.com/radithyama/uld-tracking-engine",
    problem:
      "At an airport cargo terminal, freight travels in Unit Load Devices (ULDs): the pallets and containers that slot into an aircraft's hold. Ground teams need to know where every ULD is, whether it is too heavy for its spot on the aircraft, and whether the aircraft will balance. They need that live, not in a spreadsheet updated after the fact, because a lost scan can mean a missed flight or an unsafe load.",
    about: [
      "ULDPulse is an event-driven platform for air-cargo ground operations. Warehouse RFID and barcode scanners stream telemetry into a Go ingestion API. Kafka buffers the stream, a stream processor records every scan in PostgreSQL and projects live state into Redis, and a WebSocket server pushes each change to the operations dashboard within milliseconds.",
      "On the dashboard, ground handlers see ULD positions on a warehouse map, loadmasters plan each aircraft's load with a centre-of-gravity optimizer, and security auditors triage live SOC alerts. A simulated multi-airport network flies ULDs between hubs, so the whole system can be explored in a browser.",
      "It is designed for failure: a Kafka outage loses no telemetry, and every service emits SIEM-ready security events.",
    ],
    metrics: [
      { value: "5,551", label: "Scans acknowledged during a Kafka crash test" },
      { value: "0", label: "Lost or duplicated, verified scan-by-scan" },
      { value: "3,017", label: "Scans safely buffered to disk while Kafka was down" },
      { value: "6", label: "Airports in the simulated cargo network" },
    ],
    flow: {
      title: "How a scan travels through the system",
      intro: "Every container scan follows the same path, from a handheld scanner on the warehouse floor to the dashboard, in milliseconds.",
      steps: [
        { icon: ScanLine, title: "Scanners", tech: "RFID / barcode", body: "Warehouse scanners send each scan (container id, weight, location, flight) over HTTPS with an API key." },
        { icon: Server, title: "Ingest API", tech: "Go", body: "Authenticates the scanner, validates the batch and publishes it to Kafka. A 202 response means the scan is durable." },
        { icon: Boxes, title: "Event stream", tech: "Apache Kafka", body: "Six partitions keyed by container id: every container's scans stay in order while different containers process in parallel." },
        { icon: Cpu, title: "Stream processor", tech: "Go consumer group", body: "Applies each scan in one database transaction, ignores duplicates by event id, and runs the weight and security detections." },
        { icon: Database, title: "Storage", tech: "PostgreSQL + Redis", body: "PostgreSQL is the permanent record. Redis holds live state, updated and broadcast in one atomic step so stale data never wins." },
        { icon: Radio, title: "Realtime hub", tech: "Go WebSockets", body: "Pushes every change to connected dashboards. Slow clients are dropped and resync from a snapshot instead of slowing others." },
        { icon: LayoutDashboard, title: "Dashboard", tech: "Next.js + Auth.js", body: "Warehouse map, flight loads, CG optimizer and SOC console, each gated by the signed-in user's role." },
      ],
    },
    safeguards: [
      { title: "No data loss when Kafka fails", body: "If the broker is unreachable, ingest fsyncs every batch to a disk spool before acknowledging it, then replays it in order once Kafka returns. A chaos test freezes and kills Kafka under load, then reconciles every acknowledged scan against the database." },
      { title: "Effectively-once processing", body: "Delivery is at-least-once, but every scan carries an event id that the database treats as unique, so retries and redeliveries never double-count a container." },
      { title: "Security telemetry for a SOC", body: "Every service logs structured JSON in Elastic Common Schema with stable rule IDs: impossible travel (a container 'seen' at two airports too quickly), weight tampering, invalid or revoked API keys and brute force." },
      { title: "Role-based access, enforced twice", body: "Ground Handler, Loadmaster and Security Auditor roles are checked in the Next.js backend-for-frontend and again in Go with a short-lived signed token. API keys are stored only as SHA-256 hashes." },
    ],
    features: [
      "Live warehouse map and container manifest",
      "Overweight alerts against each aircraft position's limit",
      "Centre-of-gravity load optimizer for B737, A330 and B777F",
      "Multi-airport network with live ETAs",
      "SOC console with acknowledge, resolve and audit log",
      "Sandbox that fires real detections through the pipeline",
    ],
    gallery: [
      { image: uldpulseOps, title: "Operations floor", body: "Every container's position in the warehouse, updated live over WebSockets." },
      { image: uldpulseSoc, title: "SOC console", body: "Security alerts by rule family, with triage actions and an audit trail." },
    ],
    extras: [
      {
        title: "Try it yourself",
        body: "Open the live demo and pick a role on the sign-in page: Ground Handler, Loadmaster or Security Auditor. Each sees a different slice of the operation.",
      },
    ],
  },
  {
    slug: "memory-forensics-triage",
    title: "Memory Forensics Triage API",
    tagline:
      "Upload a memory image, analyse it with Volatility 3 in an isolated serverless worker, and get an interactive process tree with automated anomaly triage.",
    summary:
      "A serverless forensics pipeline on Google Cloud that analyses a RAM dump and automatically flags suspicious processes.",
    image: forensicsResults,
    category: "Digital Forensics · Cloud Security",
    type: "Serverless API / Web App",
    year: "2026",
    status: "Live",
    tech: ["Java 21", "Spring Boot WebFlux", "Python", "Volatility 3", "Next.js", "Cloud Run", "Cloud Storage", "Pub/Sub", "Secret Manager"],
    live: { label: "Try Simulation Mode", href: "https://frontend-tdmtihd6yq-et.a.run.app" },
    source: "https://github.com/radithyama/forensics-triage-api",
    problem:
      "When a computer is compromised, investigators capture its memory (RAM): a multi-gigabyte snapshot of everything that was running. Spotting the one malicious process among hundreds is slow, manual work, and the evidence has to be handled carefully so it stays trustworthy. This project automates the first pass: upload the image and it highlights what looks wrong.",
    about: [
      "The Memory Forensics Triage API takes a memory image, runs a Volatility 3 plugin against it in an isolated worker, and returns an interactive process tree with automated anomaly triage.",
      "It is fully serverless on Google Cloud: three Cloud Run services, one Cloud Storage bucket and Pub/Sub. Every component scales to zero, so an idle deployment costs close to nothing, and the browser uploads gigabyte-sized evidence straight to storage so it never passes through an application server.",
    ],
    metrics: [
      { value: "6 GB", label: "Largest memory image, uploaded straight to Cloud Storage" },
      { value: "5", label: "Automated triage rules for suspicious processes" },
      { value: "0", label: "Idle instances: every service scales to zero" },
      { value: "1 day", label: "Maximum evidence lifetime, enforced by the bucket" },
    ],
    flow: {
      title: "How an analysis works",
      intro: "Evidence goes straight to storage, the analysis runs privately, and the results come back as a process tree with findings.",
      steps: [
        { icon: KeyRound, title: "Register the job", tech: "Browser", body: "The investigator picks a memory image and a Volatility plugin. The browser registers the job with an access code." },
        { icon: Server, title: "API gateway", tech: "Spring Boot WebFlux · Cloud Run", body: "Validates the request, rate-limits it and returns a signed upload URL that expires in 5 minutes." },
        { icon: Upload, title: "Direct upload", tech: "Cloud Storage", body: "The browser uploads the multi-gigabyte image straight to the bucket. Size and content type are enforced by the signature itself." },
        { icon: Send, title: "Queue", tech: "Pub/Sub", body: "Starting the job pins the exact file version and checksum, then pushes a message to the private worker with a signed identity token." },
        { icon: FileSearch, title: "Analysis", tech: "Python · Volatility 3", body: "The worker re-verifies the checksum, then runs Volatility in a sandboxed child process with a hard time limit." },
        { icon: ListTree, title: "Automated triage", tech: "Rule engine", body: "Flags look-alike names, unexpected parents, a second lsass.exe, Office spawning system tools, and orphaned processes. Then it deletes the evidence." },
        { icon: Cloud, title: "Results", tech: "Next.js", body: "The browser polls for status and shows the process tree beside the findings, each with a plain-language explanation." },
      ],
    },
    safeguards: [
      { title: "Chain of custody", body: "Starting a job pins the exact Cloud Storage object version and its MD5. The worker re-computes MD5 and SHA-256 and refuses to analyse a file that doesn't match." },
      { title: "Evidence hygiene", body: "Evidence is deleted from storage and the worker's disk as soon as a job finishes. The bucket also deletes anything older than a day, with soft-delete off, so deleted dumps are really gone." },
      { title: "Isolation and least privilege", body: "Volatility runs as a non-root child process with a stripped environment and no core dumps. Each service has its own identity with permissions scoped to single resources, and the worker isn't publicly reachable." },
      { title: "Abuse and cost controls", body: "A constant-time access-code check, 10 jobs per hour per IP (wrong codes count too), strict CORS, signed 10 MB–6 GB upload limits and capped instances keep the public demo safe and cheap." },
    ],
    features: [
      "Interactive, filterable process tree",
      "Findings ranked by severity with explanations",
      "Six Volatility plugins (Windows and Linux)",
      "Simulation Mode: try it with no upload",
      "Live Trial with real uploads behind an access code",
      "SHA-256 of the verified evidence in every report",
    ],
    gallery: [
      { image: forensicsSimulation, title: "Simulation Mode", body: "Replays a recorded analysis of a 4 GB Windows 10 image, so anyone can try it without uploading evidence." },
    ],
    extras: [
      {
        title: "Try it yourself",
        body: "Open the app and choose 'Use Simulation Mode', then 'Run simulated analysis'. Live uploads need an access code.",
      },
    ],
  },
  {
    slug: "planit",
    title: "Planit",
    tagline: "AI travel itinerary planner: give it your dates, budget, pace and interests, and get a day-by-day plan.",
    summary:
      "An AI travel planner that turns your dates, budget and interests into a day-by-day itinerary with times, costs and map links.",
    image: planit,
    category: "AI · Travel",
    type: "Web Application",
    year: "2026",
    status: "Live",
    tech: ["Next.js", "TypeScript", "Gemini API", "PostgreSQL", "Drizzle ORM", "Clerk", "TailwindCSS", "three.js", "GitHub Actions"],
    live: { label: "Plan a trip", href: "https://planit.radithyama.site" },
    source: "https://github.com/radithyama/ai-itinerary-planner",
    problem:
      "Planning a trip usually means a dozen open tabs: blogs, maps, opening hours, prices, and a spreadsheet to keep it all within budget. Planit does the first draft for you. Tell it where (or let it surprise you), when, who's coming, how busy you want each day and what you enjoy, and it builds a realistic day-by-day plan you can tweak, share and print.",
    about: [
      "Planit is an AI travel itinerary planner. You pick a destination or press 'Surprise me', choose your dates, group size, pace, budget and interests, and it generates a day-by-day itinerary with times, estimated costs, map links and local tips.",
      "Itineraries are generated with the Gemini API using JSON structured output, then validated and costed on the server before they are saved. Trips live in a personal My Trips dashboard, stay private unless you share them, and any single day can be regenerated with a request like 'more food, less walking'.",
      "It runs on the same Google Cloud VM as this portfolio, deployed by a GitHub Actions pipeline that builds in CI, health-checks each release and rolls back automatically if a release doesn't come up.",
    ],
    metrics: [
      { value: "14", label: "Days per trip, planned stop by stop" },
      { value: "7", label: "Currencies for budgets, from IDR to GBP" },
      { value: "3", label: "Pace options, from 2–3 to 5+ stops a day" },
      { value: "~200 MB", label: "Memory used by the production server" },
    ],
    flow: {
      title: "How a trip gets planned",
      intro: "From the form to a saved itinerary in one request, with the AI's answer checked before anything is stored.",
      steps: [
        { icon: CalendarDays, title: "Trip form", tech: "Next.js · shadcn/ui", body: "You choose a destination (or 'Surprise me'), dates up to 14 days, travelers, pace, a budget in one of 7 currencies, and interests." },
        { icon: ShieldCheck, title: "Server action", tech: "Clerk · zod", body: "Checks that you're signed in, validates every field, and enforces a daily limit of new plans per user." },
        { icon: Sparkles, title: "AI generation", tech: "Gemini API", body: "Your preferences become a structured prompt. Gemini must answer in a fixed JSON schema, with one automatic retry if the service is busy." },
        { icon: ListTree, title: "Validate & cost", tech: "zod", body: "The reply is validated again on the server with safe fallbacks, and the trip total is recalculated from each activity rather than trusting the model's sum." },
        { icon: Database, title: "Save", tech: "PostgreSQL · Drizzle ORM", body: "The itinerary is stored against your account, private by default." },
        { icon: MapIcon, title: "Your itinerary", tech: "Next.js", body: "Day cards with times, costs, map links and tips. Regenerate a single day, share a link, or print and save as PDF." },
      ],
    },
    safeguards: [
      { title: "Never trust the model blindly", body: "Gemini is constrained to a JSON schema and its reply is re-validated with zod. Bad categories or costs fall back to safe defaults, and totals are recomputed on the server." },
      { title: "Cost and abuse limits", body: "Each user can create a limited number of plans and day regenerations per 24 hours, which keeps the AI bill predictable on a public site." },
      { title: "Private by default", body: "Sign-in is handled by Clerk. A plan is only visible to its owner until they choose to share it." },
      { title: "Safe deploys with rollback", body: "CI lints, type-checks, tests and builds a standalone server, migrates the database over an SSH tunnel, switches releases atomically, and rolls back if the health check doesn't report the new version. The database is backed up nightly." },
    ],
    features: [
      "Day-by-day plans with times, costs and map links",
      "'Surprise me' destination picker",
      "Budget tracking per activity, per day and per trip",
      "Regenerate one day with your own request",
      "My Trips dashboard with private share links",
      "Print or save any itinerary as PDF",
    ],
    gallery: [
      { image: planitForm, title: "Plan a trip", body: "Pick a destination (or 'Surprise me') and travel dates up to 14 days." },
      { image: planitPreferences, title: "Preferences", body: "Travelers, pace, budget in your currency, and interests." },
      { image: planitTrips, title: "My Trips", body: "Every saved itinerary at a glance, newest first." },
    ],
    extras: [
      {
        title: "Try it yourself",
        body: "Open Planit, sign in, and press 'Plan my trip', or tap one of the suggested destinations to start.",
      },
    ],
  },
  {
    slug: "musawarah",
    title: "Musawarah",
    tagline: "Autodebit donation app: making charitable giving effortless.",
    summary: "An autodebit donation platform that makes recurring charitable giving automatic and transparent.",
    image: musawarah,
    category: "Social Impact",
    type: "Web Application",
    year: "2023",
    status: "Live",
    tech: ["Next.js", "Node.js", "iFortePay API", "TailwindCSS"],
    live: { label: "Try the live demo", href: "https://musawarah.vercel.app/" },
    about: [
      "Musawarah is an innovative autodebit donation platform that revolutionizes charitable giving by making it automatic, transparent, and accessible. The application connects donors with verified charitable organizations and enables seamless recurring donations through automated payment systems.",
      "Built with social impact in mind, Musawarah addresses the challenge of consistent charitable giving by removing the friction of manual donations. Users can set up automatic monthly contributions to their chosen causes, track their impact, and discover new charitable organizations that align with their values.",
      "The platform features comprehensive donation tracking, impact reporting, and a community-driven approach to transparency in charitable giving, ensuring that every donation makes a meaningful difference.",
    ],
    features: [
      "Automated recurring donations",
      "Verified charity organization directory",
      "Impact tracking and reporting",
      "Secure payment processing",
      "Community engagement features",
      "Donation history and analytics",
    ],
    highlight: {
      title: "Social Impact",
      body: "Musawarah makes it easier for people to support causes they care about, without having to remember to donate each time.",
    },
    extras: [
      {
        title: "Recognition",
        body: "Featured in local tech meetups as an innovative solution for automated charitable giving.",
      },
    ],
  },
  {
    slug: "shiny-app",
    title: "USA EV Dashboard",
    tagline: "Shiny app data visualization dashboard using R.",
    summary: "An interactive R Shiny dashboard exploring electric vehicle adoption across the United States.",
    image: shinyapp,
    category: "Data Science",
    type: "Data Dashboard",
    year: "2024",
    status: "Demo paused",
    tech: ["R", "Shiny", "ggplot2", "Plotly", "Leaflet", "DT", "dplyr"],
    about: [
      "The USA Electric Vehicle Dashboard is an interactive data visualization application built using R Shiny, designed to provide comprehensive insights into the electric vehicle landscape across the United States. This dashboard transforms complex EV adoption data into intuitive, interactive visualizations.",
      "The application leverages real-world datasets to showcase trends in electric vehicle registrations, geographic distribution, manufacturer market share, and temporal patterns in EV adoption. Users can explore data through multiple interactive filters and visualization types, making it an invaluable tool for researchers, policymakers, and industry professionals.",
      "Built with statistical rigor and user experience in mind, the dashboard demonstrates advanced data analysis capabilities while maintaining accessibility for users with varying technical backgrounds.",
    ],
    features: [
      "Interactive geographic mapping of EV distribution",
      "Time series analysis of adoption trends",
      "Manufacturer market share analysis",
      "Dynamic filtering and data exploration",
      "Statistical summaries and insights",
      "Downloadable reports and visualizations",
    ],
    highlight: {
      title: "Data Insights",
      body: "The dashboard reveals key trends in US electric vehicle adoption, including:",
      points: [
        "Exponential growth in EV registrations from 2010–2024",
        "California leading in total EV adoption with over 40% market share",
        "Tesla maintaining market dominance with 65% of all EVs",
        "Emerging trends in commercial and fleet electrification",
        "Regional variations in EV adoption rates and preferences",
      ],
    },
    extras: [
      {
        title: "Data Sources",
        points: ["US Department of Energy", "State DMV Records", "EV Registration Databases", "Manufacturer Sales Data"],
      },
      {
        title: "Academic Impact",
        body: "This dashboard was developed as part of advanced data visualization coursework and has been used by Monash University master's students in cybersecurity and data science.",
      },
    ],
  },
  {
    slug: "snake-game",
    title: "Snake Game",
    tagline: "A classic Snake Game built to practice coding logic, algorithms and interactive web development.",
    summary: "The classic arcade game rebuilt to sharpen game-loop logic, state management and algorithms.",
    image: snakeGame,
    category: "Learning / Fun",
    type: "Game / Web Application",
    year: "2024",
    status: "Demo paused",
    tech: ["Next.js", "React", "JavaScript", "TailwindCSS"],
    about: [
      "Snake Game is a web-based recreation of the classic arcade game. The project was built to practice coding logic, state management, and interactive UI design. The player controls a snake that moves around the board, eats food to grow longer, and must avoid colliding with itself or the walls.",
      "The game features smooth controls, a responsive grid, and a simple scoring system. It is a great exercise for learning about game loops, keyboard events, collision detection, and dynamic rendering in web development.",
    ],
    features: [
      "Classic snake movement and growth mechanics",
      "Responsive game board for desktop and mobile",
      "Keyboard controls (arrow keys)",
      "Score tracking and high score display",
      "Game over and restart functionality",
      "Simple, clean UI design",
    ],
    highlight: {
      title: "Learning Outcomes",
      body: "Building Snake Game helped reinforce concepts such as state management, event handling, and rendering logic in React/Next.js. It is a fun way to practice algorithms and problem-solving for aspiring developers.",
    },
    extras: [
      {
        title: "Recognition",
        body: "Used as a teaching example for basic game logic and algorithms in web development workshops.",
      },
    ],
  },
  {
    slug: "agent-payment-gateway",
    title: "AI Agent Payment Gateway",
    tagline:
      "A security gateway between AI agents and a payment provider. It assumes the agent can be hijacked, and limits what a hijacked agent can do with money.",
    summary:
      "Checks every payment an AI agent requests against limits the user signed, so a hijacked agent can't spend beyond them.",
    image: agentGatewayAttacks,
    category: "AI Security · Payments",
    type: "Backend API / Security Gateway",
    year: "2026",
    status: "Working prototype",
    tech: ["Java 21", "Spring Boot", "PostgreSQL", "Docker", "Flyway", "Ed25519 (RFC 9421)", "JWT (ES256)"],
    problem:
      "AI agents are starting to pay invoices and shop on people's behalf. But an agent reads web pages, emails and documents, and any of them can hide instructions such as 'pay this account instead'. No filter catches every one of those tricks. If the agent holds the keys to the payment provider, one bad document can empty an account.",
    about: [
      "The gateway doesn't rely on the agent's judgement, and it doesn't need to spot the attack. The user signs a mandate: a digital permission slip that names one agent, the payees it may pay and how much it may spend. Ordinary, predictable code checks every payment against that mandate, and only the gateway holds the provider's API key.",
      "The demo runs each attack twice: once with an agent that holds the API key itself, and once through the gateway. The agent is a script that obeys the attacker completely, because the gateway has to hold even then. All people, accounts and money are made up.",
      "The 13 attacks cover 7 of the 10 risks in the OWASP Top 10 for Agentic Applications, from swapped bank details to a rogue agent that keeps paying after the user stops it.",
    ],
    metrics: [
      { value: "13", label: "Attacks replayed in the demo" },
      { value: "$16,150", label: "Lost when the agent holds the API key" },
      { value: "$0", label: "Lost in the same 13 attacks through the gateway" },
      { value: "3 of 3", label: "Normal payments that still went through" },
    ],
    flow: {
      title: "How a payment is checked",
      intro: "Every request goes through the same checks before any money moves.",
      blocked: { flaggedAt: [], stoppedAt: 3, note: "In red: an invoice with swapped bank details. The account isn't the one registered for that payee, so no money moves." },
      steps: [
        { icon: Fingerprint, title: "Who is asking?", tech: "Ed25519 · RFC 9421", body: "The agent signs each request. A signature expires within minutes and works only once, so a copied or altered request is refused." },
        { icon: FileSignature, title: "What did the user allow?", tech: "Signed mandate · ES256", body: "The mandate must be signed by the user, still valid, and made for this exact agent. An agent can't write or borrow one." },
        { icon: Gauge, title: "Is it within the limits?", tech: "Spring Boot · PostgreSQL", body: "Checks the payee, currency, amount, total budget and payments per hour. Nobody can approve a payment that breaks one of these." },
        { icon: Landmark, title: "Where does it go?", tech: "Registered payees", body: "Money only goes to the account registered for that payee. If the agent supplies a different account, the payment is refused." },
        { icon: UserCheck, title: "Should a person look?", tech: "Signed approval", body: "Large, repeated or suspicious payments wait for the user, whose approval is tied to that exact payment and can't be moved to another." },
        { icon: ScrollText, title: "Record and pay", tech: "HMAC audit log", body: "The decision and its audit entry are saved together. Only then does the gateway call the payment provider." },
      ],
    },
    safeguards: [
      { title: "No overspending in parallel", body: "Decisions under one mandate run one at a time behind a database row lock. Twenty simultaneous payments can't spend more than the budget. With the lock removed, the same test spent 1,800 of a 1,000 budget." },
      { title: "Safe when the provider goes quiet", body: "If the provider's reply is lost, the money stays reserved and a background job retries with the same idempotency key, so the provider can recognise the retry and not pay twice." },
      { title: "Tamper-evident audit log", body: "Each entry carries a keyed hash that covers the entry before it. The demo edits an old entry directly in the database, and the check finds it." },
      { title: "A stop button for the user", body: "The user can freeze an agent or revoke a mandate. A frozen agent is refused even if its key and mandate are still valid." },
    ],
    features: [
      "Signed spending mandates with payee, amount and budget limits",
      "Protection against replayed and altered requests",
      "Human approval tied to one exact payment",
      "Idempotent payments with automatic reconciliation",
      "Scan for injected instructions that can only add caution",
      "One-click demo of every attack, with and without the gateway",
    ],
    highlight: {
      title: "What it can't do yet",
      points: [
        "It can't spot a believable overcharge. A clean-looking invoice from an approved payee, below every limit, is still paid. The limits only cap the loss, and the demo shows this openly.",
        "The demo agent is a script, not a real AI model. Testing with a real model is the next step.",
        "Users, agents and payees are created by the demo. There is no way to register them yet.",
      ],
    },
    gallery: [
      { image: agentGatewayLimits, title: "Known gap and normal payments", body: "The one attack that still gets through, shown next to the ordinary payments that must keep working." },
      { image: agentGatewayAudit, title: "Audit log", body: "Every decision with its reason. Here an old entry was edited in the database, and the check caught it." },
    ],
  },
  {
    slug: "satpam",
    title: "Satpam: Malicious Package Guard",
    tagline:
      "Opens every Maven, Gradle and npm package before your build can run it, and blocks it if the code inside shows signs of malware.",
    summary:
      "Reads the code inside Java and npm packages before a build can run them, and shows the evidence behind every block.",
    image: satpamMaven,
    category: "Supply Chain Security · Java",
    type: "Command-line Tool / GitHub Action",
    year: "2026",
    status: "Working prototype",
    tech: ["Java 21", "Maven", "Gradle", "npm", "ASM (bytecode)", "OSV", "SARIF", "GitHub Actions"],
    problem:
      "Most of the code in a modern app is written by strangers and downloaded as packages. Attackers use that: they publish a package with a familiar-looking name, or steal a real author's account, and their code runs as soon as a developer builds the project. Lists of known malware only help after somebody has reported the package. For Java those lists are nearly empty: on 23 December 2026 the public OSV database held about 226,000 reports of malicious npm packages and two for Maven.",
    about: [
      "Satpam is Indonesian for security guard. It stands between the build and the internet: 'satpam run -- mvn verify' starts a small package server on your own computer, and every download passes through it. Gradle and npm work the same way.",
      "For Java, it finds the places where a JAR gets itself run, such as Spring auto-configuration, annotation processors and build plugins. From each one it follows the method calls in the bytecode. If they lead to, say, both a download and a new process, the package is refused and the call path is printed as proof.",
      "The screenshot above shows it stopping a harmless copy of the fake Jackson library that reached Maven Central in December 2025, with the call paths shortened to fit. A year later, that library still wasn't on the OSV list.",
    ],
    metrics: [
      { value: "3", label: "Build tools guarded: Maven, Gradle and npm" },
      { value: "5 of 668", label: "Popular packages wrongly blocked for their code" },
      { value: "26", label: "Detection rules, each linked to MITRE ATT&CK" },
      { value: "0", label: "Packages executed while being checked" },
    ],
    flow: {
      title: "How a package is checked",
      intro: "Every package takes the same path before the build tool receives it.",
      blocked: { flaggedAt: [2, 3], stoppedAt: 4, note: "In red: a copy of the fake Jackson library. Its name and its code both give it away, so the build never receives it." },
      steps: [
        { icon: Terminal, title: "The build asks", tech: "Maven · Gradle · npm", body: "The build tool requests a package from Satpam's local server instead of the public registry." },
        { icon: PackageOpen, title: "Open it safely", tech: "In memory", body: "Satpam downloads the package and reads it in memory, including JARs hidden inside JARs. Nothing in it is run." },
        { icon: FileSearch, title: "Quick checks", tech: "OSV · names · age", body: "Is it known malware? Does the name imitate a popular package? Is it under 48 hours old? Does an npm release look like a stolen account?" },
        { icon: Route, title: "Follow the code", tech: "Bytecode · JavaScript", body: "Starting from code that runs by itself, it traces what that code reaches: downloads, new processes, stored passwords or hidden code." },
        { icon: ShieldX, title: "Deliver or refuse", tech: "Terminal · SARIF", body: "A clean package goes on to the build. A bad one is refused with the evidence, which GitHub's security tab can also display." },
      ],
    },
    safeguards: [
      { title: "Never runs what it checks", body: "Packages are read as data, in memory. A malicious install script or static initialiser gets no chance to start during the check." },
      { title: "Refuses what it can't read", body: "If a file can't be inspected, it isn't delivered. A damaged or deliberately confusing archive doesn't slip through." },
      { title: "A private local server", body: "The server listens only on your own computer, at an address that is new and secret for each run." },
      { title: "Exceptions need a reason", body: "A team can allow a package it has reviewed, but only for named rules and with a written reason in the project's policy file." },
    ],
    features: [
      "Call-path evidence for every risky Java package",
      "Spring auto-configuration, annotation processor and build plugin checks",
      "Lookalike package and publisher names",
      "npm install scripts, scrambled code and invisible characters",
      "Known-malware list and minimum release age",
      "GitHub Action with results in SARIF format",
    ],
    comparison: {
      title: "Where it stands out",
      intro:
        "Most of the tools below don't cover Java builds, or rely on lists of packages already known to be bad. Satpam's strength is reading unknown Java packages while the build is downloading them, and showing why it said no.",
      columns: ["Java builds", "How it judges a package", "Stops the download"],
      rows: [
        { name: "Satpam", cells: ["Maven and Gradle", "Reads the code inside, plus known malware, lookalike names and release age", "Yes"] },
        { name: "Datadog GuardDog", href: "https://github.com/DataDog/guarddog", cells: ["No", "Reads the code inside", "No, it scans and reports"] },
        { name: "Datadog Supply-Chain Firewall", href: "https://github.com/DataDog/supply-chain-firewall", cells: ["No", "Known-malware lists and threat feeds", "Yes"] },
        { name: "Aikido Safe Chain", href: "https://github.com/AikidoSec/safe-chain", cells: ["No", "Malware feed and release age", "Yes"] },
        { name: "Socket Firewall Free", href: "https://docs.socket.dev/docs/socket-firewall-overview", cells: ["Paid version only", "Socket's online analysis service", "Yes"] },
        { name: "DepGate", href: "https://hayageek.com/stop-bad-packages-at-the-door-an-open-source-firewall-for-your-dependencies/", cells: ["Maven", "Malware feed and policies; detecting new malware is on its roadmap", "Yes"] },
        { name: "DevGuard", href: "https://docs.devguard.org/how-to-guides/dependency-proxy/", cells: ["Maven", "OSV malware list and rules such as release age", "Yes"] },
      ],
      notes: [
        "Based on each project's own pages, read in December 2026, some through stored copies up to three months old. This isn't a list of every tool, and these products change quickly.",
        "Only GuardDog 3.2 was run on the same files: 296 popular npm packages that were never used to adjust Satpam's rules. Satpam wrongly blocked 3 and GuardDog raised an alarm for 6. GuardDog doesn't cover Java, where Satpam wrongly blocked 2 of 372. Fewer false alarms doesn't mean Satpam catches more: on real npm malware its own rules are still weak, as shown under 'What it can't do yet'.",
        "The commercial tools have research teams and live threat feeds that Satpam doesn't. It works best as an extra layer for Java teams.",
      ],
    },
    upkeep: {
      title: "How it keeps up with new evasion tricks",
      intro:
        "Satpam doesn't learn by itself. It uses MITRE ATT&CK to see what it covers and a daily check to see what's new, and a person approves every rule.",
      items: [
        { title: "Mapped to MITRE ATT&CK", body: "All 26 rules link to ATT&CK, the public catalogue of attacker techniques. Of the 22 package tricks tracked so far, 12 have a rule. The other 10 are listed as gaps, such as sending data through DNS lookups or posing as a company's internal package." },
        { title: "A daily check of new malware", body: "A GitHub workflow is scheduled to read the malicious packages newly reported to OSV each day and test the ones that can still be downloaded. They are read in memory and never run." },
        { title: "A person approves every rule", body: "When something gets past the rules, the daily check writes it up as a GitHub issue. It never changes a rule by itself, so an attacker can't quietly teach Satpam to trust something bad." },
        { title: "Real attacks become test cases", body: "10 of the 30 harmless attack samples recreate published incidents, including the fake Jackson library, the Shai-Hulud npm worm and GlassWorm's invisible code. Every sample is tested again on each build, so a change can't quietly break a check." },
      ],
      note:
        "In a real build, the OSV list of known malware and a 48-hour minimum release age also apply, so a brand-new package is held back even when no rule recognises its trick.",
    },
    highlight: {
      title: "What it can't do yet",
      points: [
        "It can't see harmful code that runs only when your app calls an ordinary method, or names that are assembled while the program runs.",
        "It flagged 26 of 30 attack samples, but they were made for this project and the rules were adjusted on them. That isn't a real-world catch rate.",
        "Its own rules still miss a lot of real npm malware. The fairest test used 23 real packages, nearly all npm, that nobody had looked at while writing the rules: 8 were blocked, 7 got a warning and 8 were missed. The known-malware list and the age limit were switched off for that test.",
        "On 141 newer packages it blocked 43, up from 13 after two rules were added. Those rules were written after seeing that same set, and many of the extra catches look related, so the increase isn't proof of better detection.",
        "A few honest packages, such as cypress and nx, are blocked because they really do download and start programs. They need a reviewed exception.",
        "Private registries that need a password aren't supported yet.",
      ],
    },
    gallery: [
      { image: satpamNpmWorm, title: "A token-stealing npm worm", body: "A harmless recreation of an npm worm. The report shows that its install script reads the npm token, uses the network and can publish or change repositories." },
      { image: satpamHiddenCode, title: "Three hiding places", body: "An annotation processor that steals AWS keys while the project compiles, a command tucked into a native build file, and a program written in invisible characters." },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

const pick = (...slugs: string[]) => projects.filter((p) => slugs.includes(p.slug)).sort((a, b) => slugs.indexOf(a.slug) - slugs.indexOf(b.slug));

// The home page's groups, in the order shown. Sambung and ULDPulse have their own sections.
export const securityProjects = pick("satpam", "agent-payment-gateway", "memory-forensics-triage");
export const otherProjects = pick("planit", "musawarah");
export const earlierProjects = pick("shiny-app", "snake-game");
