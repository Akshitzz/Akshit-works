import Image from "next/image";
import Link from "next/link";
import { caseStudies, articles } from "@/lib/articles";
import { blogs, type Post } from "@/lib/blog";
import { projects, type Project } from "@/lib/projects";
import { Artwork } from "./artwork";
import { Stack } from "./collection";
import { ReadingProgress, ShareButton } from "./story-controls";
import styles from "./pages.module.css";

export function Story({ item }: { item: Project | Post }) {
  const project = "website" in item;
  const sections = project ? caseStudies[item.slug] : articles[item.slug];
  const base = project ? "/projects" : "/blog";
  const collection = project ? projects : blogs;
  const next = collection[(collection.findIndex(entry => entry.slug === item.slug) + 1) % collection.length];

  return (
    <article className={styles.story}>
      <Link href={base} className={styles.back} data-sound="close">
        <span aria-hidden="true">↩</span> Back to {project ? "Projects" : "Blog"}
      </Link>
      {!project && <Artwork item={item} />}
      <header className={styles.title}>
        <h1>{item.title}</h1>
        <p>{project ? item.description : item.dek}</p>
        <div className={styles.meta}>
          {project ? (
            <>
              <div className={styles.tools}>{item.year} <Stack tools={item.tools} /></div>
              <div className={styles.actions}>
                <a href={item.website} target="_blank" rel="noopener noreferrer">Website ↗</a>
                <a href={item.github} target="_blank" rel="noopener noreferrer"
                  title={item.restricted ? "Repository access required" : "View source"}>
                  <Image width={15} height={15} src="/tech/Github.svg" alt="" unoptimized />
                  GitHub {item.restricted ? "(restricted)" : "↗"}
                </a>
              </div>
            </>
          ) : (
            <><span>{item.category} · {item.time} read</span><ShareButton /></>
          )}
        </div>
      </header>
      {project && <Artwork item={item} />}
      <div className={styles.prose}>
        {sections.map(({ heading, paragraphs, code, source }, index) => (
          <section key={heading} id={`section-${index}`}>
            <h2>{heading}</h2>
            {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {code && <pre><code>{code}</code></pre>}
            {source && (
              <a className={styles.source} href={source.href} target="_blank" rel="noopener noreferrer">
                {source.label} <span aria-hidden="true">↗</span>
              </a>
            )}
            {project && index === 0 && (
              <a className={styles.screen} href={item.website} target="_blank" rel="noopener noreferrer">
                <Image src={`/projects/${item.slug}.webp`} width={1280} height={800}
                  alt={`Visit the ${item.title} website`} unoptimized />
              </a>
            )}
          </section>
        ))}
      </div>
      <Link className={styles.next} href={`${base}/${next.slug}`}>
        <small>Next {project ? "project" : "post"}</small>
        <span>{next.title} →</span>
      </Link>
      <ReadingProgress key={item.slug} headings={sections.map(s => s.heading)} />
    </article>
  );
}
