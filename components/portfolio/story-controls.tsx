"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue } from "framer-motion";
import styles from "./pages.module.css";

export function ShareButton() {
  const [label, setLabel] = useState("Copy link");
  useEffect(() => {
    if (label === "Copy link") return;
    const timer = setTimeout(() => setLabel("Copy link"), 2400);
    return () => clearTimeout(timer);
  }, [label]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(location.origin + location.pathname);
      setLabel("Copied ✓");
    } catch {
      setLabel("Copy URL from address bar");
    }
  }
  return <button type="button" data-sound="copy" onClick={copyLink} aria-live="polite">{label}</button>;
}

export function ReadingProgress({ headings }: { headings: string[] }) {
  const [current, setCurrent] = useState(0);
  const progress = useMotionValue(0);
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const article = menu.current?.closest("article");
    if (!article) return;
    const sections = Array.from(article.querySelectorAll("section"));
    const update = () => {
      const last = sections[sections.length - 1].getBoundingClientRect();
      const end = scrollY + last.bottom - innerHeight + 80;
      progress.set(Math.min(1, scrollY / Math.max(1, end)));
      const passed = sections.filter(s => s.getBoundingClientRect().top <= innerHeight * 0.4);
      setCurrent(last.bottom <= innerHeight ? sections.length - 1 : Math.max(0, passed.length - 1));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [headings, progress]);

  return (
    <details className={styles.progress} ref={menu}
      onKeyDown={(event) => { if (event.key === "Escape") event.currentTarget.open = false; }}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false; }}>
      <summary aria-label={`Contents, current section: ${headings[current]}`}>
        <span>{headings[current]}</span>
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <circle cx="13" cy="13" r="10" opacity=".27" />
          <motion.circle cx="13" cy="13" r="10" style={{ pathLength: progress }} transform="rotate(-90 13 13)" />
        </svg>
      </summary>
      <nav aria-label="Table of contents">
        {headings.map((heading, i) => (
          <a key={heading} href={`#section-${i}`} aria-current={current === i ? "location" : undefined}
            onClick={() => { if (menu.current) menu.current.open = false; }}>{heading}</a>
        ))}
      </nav>
    </details>
  );
}
