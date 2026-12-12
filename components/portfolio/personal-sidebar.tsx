import { quote, reading } from "@/lib/content";
import { SongPlayer } from "./song-player";
import styles from "./portfolio.module.css";

export function PersonalSidebar() {
  return (
    <aside className={styles.personalRail} aria-label="A few personal things">
      <section aria-labelledby="reading-title">
        <h2 className={styles.cardTitle} id="reading-title">Reading list</h2>
        <ul>
          {reading.map((item, index) => (
            <li className={styles.readingItem} key={item.title}>
              <span className={styles.readingIndex}>{String(index + 1).padStart(2, "0")}</span>
              <span>
                <span className={styles.readingTitle}>{item.title}</span>
                <span className={styles.readingMeta}>{item.by} <span aria-hidden="true">·</span> {item.kind}</span>
              </span>
              <span className={styles.readingYear}>{item.meta}</span>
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
