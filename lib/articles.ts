import type { Post } from "./blog";
import type { Project } from "./projects";

import { taste } from "./posts/taste";
import { databases } from "./posts/oltp-olap";
import { nextjs } from "./posts/nextjs";

type Section = {
  heading: string;
  paragraphs: string[];
  code?: string;
  source?: { label: string; href: string };
};

export const caseStudies: Record<Project["slug"], Section[]> = {
  pikka: [
    {
      heading: "Which terminal needs me?",
      paragraphs: [
        "A coding agent can finish a task, wait for a decision or lose its connection. From another window, all three look like a quiet terminal. Pikka is my attempt to make those differences visible in one workspace.",
        "The first question I tackled was smaller. Can the interface tell whether the service on this computer is actually running?",
      ],
    },
    {
      heading: "One check across two languages",
      paragraphs: [
        "A Rust service listens on the local machine. Every five seconds the Next.js client asks it for a status record. That record is deliberately small. It carries a protocol version, the name of the service and its current status.",
        "Rust and TypeScript read the same example records in their tests. The client also checks incoming data with Zod. This gives me a way to catch a change to the wire format before it becomes a confusing error in the interface.",
      ],
    },
    {
      heading: "The desktop boundary",
      paragraphs: [
        "Tauri wraps the same interface I use in the browser. The service runs independently, so I can stop it while the desktop window stays open and watch the connection state change. Restarting the service tests the return path.",
        "That boundary matters for the next step. A closed window should never be the reason an agent loses its work.",
      ],
    },
    {
      heading: "What works today",
      paragraphs: [
        "The browser and desktop clients can connect to the local service. The workspace previews use sample data. Persistent agent sessions, isolated Git worktrees and approvals from a phone are still on the roadmap.",
      ],
    },
  ],
  "manzil-ai": [
    {
      heading: "Can I apply?",
      paragraphs: [
        "A student opens a campus hiring drive and asks a simple question. The answer can depend on their branch, graduation year, specialization, grades and the application deadline. The placement team has to answer it for an entire class.",
        "As technical co-founder of Manzil AI, I worked on bringing student records, hiring drives and follow-ups into one placement platform.",
      ],
    },
    {
      heading: "Two names for one degree",
      paragraphs: [
        "A spreadsheet might say “Computer Science and Engineering” while the hiring drive says “CSE”. A literal comparison rejects a student who meets the requirement.",
        "The eligibility check normalizes the labels and resolves known aliases before comparing them. It also keeps a list of reasons a student cannot apply. A missed deadline and an incomplete academic record need different responses.",
      ],
    },
    {
      heading: "From import to follow-up",
      paragraphs: [
        "The backend separates student imports, assessments, placements and follow-ups. Express handles the API, with TypeScript and Drizzle connecting the application to PostgreSQL. The public site uses Next.js and includes a demonstration of the calling workflow.",
        "I want a placement coordinator to be able to trace a decision back to the drive’s rules. Even when an AI assistant is part of the conversation, a question about eligibility deserves a specific answer.",
      ],
    },
  ],
};

export const articles: Record<Post["slug"], Section[]> = {
  "engineering-taste": taste,
  "oltp-vs-olap": databases,
  "nextjs-performance": nextjs,
};
