/** Starter copy. Replace the fields in this file with your own. */

export const profile = {
  name: "Akshit Sachdeva",
  photo: "/akshit.jpg",
  role: "AI ✦ Systems ✦ Design Engineer",
  interests: ["software", "AI harnesses"],
  linkedin: "https://www.linkedin.com/in/akshit-sachdeva-130854241/",
  github: "https://github.com/",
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

export const experience = [
  {
    place: "Independent",
    role: profile.role,
    span: "2024 — now",
    detail: "Interfaces, design systems, and the glue between a sketch and a shipped screen.",
  },
  {
    place: "Product studio",
    role: "Frontend engineer",
    span: "2022 — 2024",
    detail: "Shipped web products with small teams. Cared about the empty states.",
  },
  {
    place: "Early work",
    role: "Engineering",
    span: "2019 — 2022",
    detail: "Learned by building tools people actually opened a second time.",
  },
] as const;

export const projects = [
  {
    index: "01",
    title: "Field",
    year: "2025",
    stat: "12",
    statLabel: "screens",
    blurb: "A writing tool that stays out of the sentence.",
    motif: "grid",
  },
  {
    index: "02",
    title: "Court",
    year: "2025",
    stat: "02",
    statLabel: "sports",
    blurb: "Scoring for people who would rather be playing.",
    motif: "stripes",
  },
  {
    index: "03",
    title: "Northwind",
    year: "2024",
    stat: "48",
    statLabel: "tokens",
    blurb: "A type and color system with a few strong opinions.",
    motif: "dots",
  },
  {
    index: "04",
    title: "Ledger",
    year: "2024",
    stat: "01",
    statLabel: "job",
    blurb: "Quiet finance UI. Numbers in mono, everything else hushed.",
    motif: "cross",
  },
  {
    index: "05",
    title: "Signal",
    year: "2023",
    stat: "30",
    statLabel: "reads",
    blurb: "A reading list that remembers where you stopped.",
    motif: "rings",
  },
  {
    index: "06",
    title: "Atlas",
    year: "2023",
    stat: "06",
    statLabel: "maps",
    blurb: "Wayfinding for a campus that kept rearranging itself.",
    motif: "grid",
  },
] as const;

export type Project = (typeof projects)[number];

export const blogs = [
  {
    title: "Lines that hold a layout",
    dek: "Why a dotted rule can do more work than a card shadow.",
    time: "6 min",
  },
  {
    title: "Mono is for facts",
    dek: "Ratings, dates, and durations get a different voice than prose.",
    time: "4 min",
  },
  {
    title: "Empty space is a section",
    dek: "Not every column needs to be filled to feel finished.",
    time: "5 min",
  },
  {
    title: "Build the toy first",
    dek: "A small interactive thing teaches the page what it wants to be.",
    time: "8 min",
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
