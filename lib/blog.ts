export const blogs = [
  {
    slug: "engineering-taste",
    title: "Taste in design engineering",
    dek: "What a book cover, a dashed line and a second click taught me about design engineering.",
    category: "Design",
    time: "6 min",
  },
  {
    slug: "oltp-vs-olap",
    title: "Buying time with space",
    dek: "OLTP, OLAP and the cost of storing one payment twice, from a B-tree to a columnar scan.",
    category: "Databases",
    time: "11 min",
  },
  {
    slug: "nextjs-performance",
    title: "Finding the wait in Next.js",
    dek: "A performance pass through a cold visit, a slow first click and an App Router navigation.",
    category: "Next.js",
    time: "7 min",
  },
] as const;

export type Post = (typeof blogs)[number];
