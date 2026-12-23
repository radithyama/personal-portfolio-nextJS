// Real brand marks for the tools named in project stacks; files live in public/icons.
// A tool without a mark here is shown as text only. Black marks get .ic-ink so they turn light on a dark ground.
const icons: Record<string, string> = {
  Go: "go",
  "Apache Kafka": "kafka",
  PostgreSQL: "postgres",
  Redis: "redis",
  "Next.js": "nextjs",
  Docker: "docker",
  "Google Cloud": "google-cloud",
  "GitHub Actions": "github-actions",
  "Java 21": "java",
  "Spring Boot": "spring",
  "Spring Boot WebFlux": "spring",
  Python: "python",
  "Cloud Run": "google-cloud-run",
  TypeScript: "typescript",
  "Gemini API": "google-gemini",
  "Drizzle ORM": "drizzle-icon",
  TailwindCSS: "tailwindcss-icon",
  "three.js": "threejs",
  "Node.js": "nodejs",
  R: "r-lang",
  React: "react",
  JavaScript: "javascript",
};

const ink = new Set(["kafka", "nextjs", "threejs"]);

export function toolIcon(name: string) {
  const file = icons[name];
  return file ? { src: `/icons/${file}.svg`, ink: ink.has(file) } : null;
}
