export const profile = {
  name: "Akshit Sachdeva",
  photo: "/akshit.jpg",
  role: "AI ✦ Systems ✦ Design Engineer",
  interests: ["software", "AI harnesses"],
  linkedin: "https://www.linkedin.com/in/akshit-sachdeva-130854241/",
  github: "https://github.com/Akshitzz",
  leetcode: "https://leetcode.com/u/akshitzz/",
  email: "akshitsachdeva36@gmail.com",
  booking: "https://cal.com/akshit-sachdeva-1674cd/30min",
};

export const sections = [
  { id: "experience", label: "experience" },
  { id: "projects", label: "projects" },
  { id: "blogs", label: "blogs" },
  { id: "grid", label: "playground" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
export type ViewId = SectionId;

export const sectionPages = {
  experience: { href: "/work", action: "Full experience" },
  projects: { href: "/projects", action: "All projects" },
  blogs: { href: "/blog", action: "All posts" },
} as const;

export const experience = [
  {
    place: "Appzeto",
    role: profile.role,
    span: "Jun 2025 — Aug 2025",
    detail: "Built interfaces and reusable components for a shared design system.",
    tools: ["React", "Vite", "Node.js", "Express"],
    current: false,
  },
  {
    place: "Freelance work",
    role: "Full Stack Engineer",
    span: "2025 — now",
    detail: "Built web products with small teams, from the first screen to the API behind it.",
    tools: ["React", "Vite", "Node.js", "Express"],
    current: true,
  },
] as const;

export const reading = [
  {
    title: "Designing Data-Intensive Applications",
    by: "Kleppmann",
    cover: "/reading/ddia.webp",
    href: "https://dataintensive.net/",
    kind: "book",
  },
  {
    title: "A Philosophy of Software Design",
    by: "Ousterhout",
    cover: "/reading/design.webp",
    href: "https://web.stanford.edu/~ouster/cgi-bin/book.php",
    kind: "book",
  },
  {
    title: "Database Internals",
    by: "Petrov",
    cover: "/reading/database-internals.webp",
    href: "https://www.databass.dev/",
    kind: "book",
  },
] as const;

export const quote = {
  text: "The impediment to action advances action. What stands in the way becomes the way.",
  author: "Marcus Aurelius",
  source: "https://askthestoics.org/q/ma-5-20",
};

const trackId = "5UeIwcUIKTVPqBnuXnhmBD";

export const track = {
  title: "F1",
  artist: "Hans Zimmer",
  href: `https://open.spotify.com/track/${trackId}`,
  cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0288e221c63b2d703a62ff6cb9",
  preview: "https://p.scdn.co/mp3-preview/cc074b61caf59c41fc721ba54275e836b348be44",
} as const;
