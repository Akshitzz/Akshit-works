import Image from "next/image";
import { motion } from "framer-motion";
import { quote, reading } from "@/lib/content";
import { SongPlayer } from "./song-player";
import styles from "./portfolio.module.css";

export function PersonalSidebar() {
  return (
    <aside className={styles.personalRail} aria-label="A few personal things">
      <section aria-labelledby="reading-title">
        <h2 className={styles.cardTitle} id="reading-title">Engineering stuff i am reading</h2>
        <ul>
          {reading.map((item) => (
            <li className={styles.readingItem} key={item.title}>
              <motion.a
                className={styles.readingLink}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                initial="hidden"
                animate="hidden"
                whileHover="visible"
                whileFocus="visible"
                whileTap="visible"
              >
                <span>
                  <span className={styles.readingTitle}>{item.title}</span>
                  <span className={styles.readingMeta}>{item.by} <span aria-hidden="true">·</span> {item.kind}</span>
                </span>
                <motion.span
                  className={styles.readingCover}
                  aria-hidden="true"
                  variants={{
                    hidden: { opacity: 0, y: 15, scale: 0.65, rotate: 0 },
                    visible: { opacity: 1, y: -6, scale: 1, rotate: 6 },
                  }}
                  transition={{
                    type: "spring", stiffness: 400, damping: 25,
                    opacity: { duration: 0.14 },
                  }}
                >
                  <Image src={item.cover} alt="" width={64} height={84} unoptimized />
                </motion.span>
              </motion.a>
            </li>
          ))}
        </ul>
      </section>

      <div className={styles.playerStack}>
        <SongPlayer />
        <figure className={styles.quote}>
          <svg viewBox="0 0 100 76" fill="currentColor" aria-hidden="true">
            <path d="M35 0C12 10 0 28 0 50c0 16 10 26 24 26a21 21 0 0 0 6-41c-5-2-5-6-2-10 4-6 10-10 17-14Z" />
            <path d="M90 0C67 10 55 28 55 50c0 16 10 26 24 26a21 21 0 0 0 6-41c-5-2-5-6-2-10 4-6 10-10 17-14Z" />
          </svg>
          <blockquote cite={quote.source}>“{quote.text}”</blockquote>
          <figcaption>— {quote.author}</figcaption>
        </figure>
      </div>
    </aside>
  );
}
