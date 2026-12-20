export const projects = [
  {
    slug: "pikka",
    title: "Pikka",
    year: "2026",
    label: "Local-first agent workspace",
    description: "Run coding agents across machines, review their diffs and merge work from isolated Git worktrees.",
    website: "https://pikka-gamma.vercel.app/",
    github: "https://github.com/Akshitzz/pikka",
    restricted: false,
    tools: ["Next.js", "TypeScript", "React", "Rust", "Tauri", "Bun"],
  },
  {
    slug: "mmdu-social",
    title: "MMDU Social",
    year: "2026",
    label: "Student community",
    description: "100 students use MMDU Social to share campus updates, find semester notes and download past exam papers.",
    website: "https://mmdu-social.vercel.app/",
    github: "https://github.com/Akshitzz/mmdu-social",
    restricted: true,
    tools: ["Next.js", "TypeScript", "React", "MongoDB", "Tailwind CSS", "Bun"],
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
