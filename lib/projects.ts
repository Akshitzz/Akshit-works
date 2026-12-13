export const projects = [
  {
    slug: "pikka",
    title: "Pikka",
    year: "2026",
    label: "A workspace for coding agents",
    description: "A local-first workspace for running and reviewing coding agents.",
    website: "https://pikka-gamma.vercel.app/",
    github: "https://github.com/Akshitzz/pikka",
    restricted: false,
    tools: ["Next.js", "TypeScript", "React", "Rust", "Tauri", "Bun"],
  },
  {
    slug: "manzil-ai",
    title: "Manzil AI",
    year: "2026",
    label: "Campus recruitment",
    description: "One place for students and placement teams to manage campus hiring.",
    website: "https://www.manzilai.ltd/",
    github: "https://github.com/Akshitzz/placements-backend",
    restricted: true,
    tools: ["Next.js", "TypeScript", "Express", "Drizzle", "PostgreSQL", "Bun", "Tailwind CSS"],
  },
] as const;

export type Project = (typeof projects)[number];
