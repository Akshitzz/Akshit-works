import Link from "next/link";
import { sectionPages, sections, type ViewId } from "@/lib/content";
import { SocialLinks } from "./social-links";
import styles from "./portfolio.module.css";

export function SiteFooter({ onViewChange }: { onViewChange?: (view: ViewId) => void }) {
  return (
    <footer className={styles.siteFooter}>
      <div className={styles.footerMain}>
        <div className={styles.footerGroup}>
          <p className={styles.footerHeading}>Navigate</p>
          <nav aria-label="Footer">
            <Link href="/">Home</Link>
            {sections.map(({ id, label }) => {
              if (id === "grid") {
                return onViewChange && (
                  <button key={id} type="button" data-slot="navigation-link" onClick={() => onViewChange(id)}>
                    {label}
                  </button>
                );
              }
              return <Link key={id} href={sectionPages[id].href}>{label}</Link>;
            })}
            <Link href="/#reading-title">Books</Link>
          </nav>
        </div>
        <div className={styles.footerGroup}>
          <p className={styles.footerHeading}>Connect</p>
          <SocialLinks />
        </div>
      </div>
      <div className={styles.footerBottom}>
        <span className={styles.signature}>Akshit</span>
      </div>
    </footer>
  );
}
