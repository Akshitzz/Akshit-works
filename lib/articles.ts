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
      heading: "Which agent needs me?",
      paragraphs: [
        "If Claude Code is waiting for an answer on my laptop while Codex is editing files on another machine, I want to know which terminal to open first. I built Pikka to put those sessions on one board, with the task, host and current state visible together.",
        "The public site has an interactive demo. The workspace itself runs against a Rust service on a machine I control. I can open it in a browser or use the Tauri desktop app.",
      ],
    },
    {
      heading: "Leave the terminal running",
      paragraphs: [
        "The Rust service manages persistent shells. The Next.js client uses xterm.js to display them, so I can detach from a terminal and return to the session while the service keeps running. On desktop, closing the window leaves Pikka in the system tray.",
        "I can launch a task from a repository and choose a base branch. Pikka stores the task board in SQLite in the repository’s shared Git directory, which lets me follow the work across checkouts.",
      ],
    },
    {
      heading: "Two agents, two working directories",
      paragraphs: [
        "Imagine asking one agent to change a component and another to update its tests. In a shared directory, the first agent can run a test halfway through the second agent’s edit. Pikka gives each new managed Claude Code or Codex session its own Git branch and worktree.",
        "When a task is ready, I can inspect a file-by-file diff, preview the merge against the destination branch and resolve text conflicts. Pikka checks the revisions again before merging locally. The checkout stays available for follow-up work, and I decide when to push.",
      ],
    },
    {
      heading: "Across machines",
      paragraphs: [
        "Pikka’s Agent Mesh connects hosts over a private network such as Tailscale. I can choose the machines and folders for a batch of agents, then follow their progress from one board.",
        "Checking progress from a phone calls for less access than driving a terminal. A host can share activity alone, let someone watch one running agent, or allow reviewed input to that agent. Each grant expires and can be revoked from the host.",
      ],
    },
  ],
  "mmdu-social": [
    {
      heading: "Where’s last semester’s paper?",
      paragraphs: [
        "The week before an exam, a question paper shared in a class chat can be hundreds of messages away. Even if someone forwards it again, the filename rarely tells you which semester it belongs to.",
        "I built MMDU Social for students at Maharishi Markandeshwar (Deemed to be University), Mullana. It gives conversations a campus feed and study material a library students can search long after a post has slipped out of view.",
      ],
    },
    {
      heading: "Finding the right version",
      paragraphs: [
        "A student can narrow the library by course, year and semester, switch between notes and previous years’ question papers, then search by subject. Details like the uploader, download count and upvotes help students decide which file to open.",
        "Student submissions go into a review queue. A reviewer can check the document, approve it for the library or send it back with a reason. Students can follow their own submissions without having to ask an admin for an update.",
      ],
    },
    {
      heading: "Keeping files and conversations separate",
      paragraphs: [
        "I used Next.js and TypeScript for the app, Better Auth for sign-in and MongoDB for the resource records, posts and comments. Cloudflare R2 holds uploaded files, so a library search only needs to fetch the details students use to choose a document.",
        "The feed supports posts, likes, replies and animated stickers. I split the sticker catalogue into pages and cached thumbnails in the browser so opening the picker again doesn’t require loading the whole collection.",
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
