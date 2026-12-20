import Link from "next/link";
import Image from "next/image";
import { experience } from "@/lib/content";
import { projects } from "@/lib/projects";
import { blogs } from "@/lib/blog";
import { Artwork } from "./artwork";
import styles from "./collection.module.css";

const icons = {
  MongoDB: "Mongodb",
  React: "React", Vite: "Vite", "Node.js": "Nodedotjs", Express: "Express",
  "Next.js": "Nextdotjs", TypeScript: "Typescript", Rust: "Rust", Tauri: "Tauri",
  Bun: "Bun", Drizzle: "Drizzle", PostgreSQL: "Postgresql", "Tailwind CSS": "Tailwindcss",
};

export function Stack({ tools, compact = false }: {
  tools: readonly (keyof typeof icons)[];
  compact?: boolean;
}) {
  return (
    <span className={compact ? styles.miniStack : styles.stack}>
      {tools.map(name => (
        <span key={name} title={name}>
          <Image width={16} height={16} alt={name} src={`/tech/${icons[name]}.svg`} unoptimized />
          <span aria-hidden="true" className={styles.tooltip}>{name}</span>
        </span>
      ))}
    </span>
  );
}

export function ProjectBoard({ layout = "grid" }: { layout?: "grid" | "list" }) {
  return (
    <div className={layout === "grid" ? styles.cards : styles.rows}>
      {projects.map(project => (
        <Link className={styles.project} key={project.slug} href={`/projects/${project.slug}`} prefetch data-sound="open">
          <Artwork item={project} />
          <div className={styles.summary}>
            <div className={styles.topline}><h3>{project.title}</h3><small>{project.year}</small></div>
            <p>{project.description}</p>
            <Stack tools={project.tools} compact />
          </div>
        </Link>
      ))}
    </div>
  );
}

export function ExperienceList({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className={styles.jobs}>
      {experience.map(job => (
        <section key={job.place} className={styles.job}>
          <div className={styles.topline}>
            <h3>{job.place}{job.current && <span className={styles.active}>Working</span>}</h3>
            <span>{job.span}</span>
          </div>
          <p>{job.role}</p>
          {detailed && <h4>Technologies &amp; tools</h4>}
          <Stack tools={job.tools} />
          {detailed && <><h4>What I worked on</h4><p>{job.detail}</p></>}
        </section>
      ))}
    </div>
  );
}

export function BlogList({ category = "All" }: { category?: string }) {
  return (
    <div className={styles.posts}>
      {blogs.filter(post => category === "All" || post.category === category).map(post => (
        <Link key={post.slug} href={`/blog/${post.slug}`} className={styles.post} prefetch data-sound="open">
          <div>
            <h3>{post.title}</h3>
            <p>{post.dek}</p>
            <small><span>{post.category}</span> {post.time} read</small>
          </div>
          <span className={styles.read}>Read more <span aria-hidden="true">→</span></span>
        </Link>
      ))}
    </div>
  );
}
