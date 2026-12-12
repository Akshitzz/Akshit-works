import { profile, sections, type ViewId } from "@/lib/content";
import { SocialLinks } from "./social-links";
import styles from "./portfolio.module.css";

export function SiteFooter({ onViewChange }: { onViewChange: (view: ViewId) => void }) {
  return (
    <footer className={styles.siteFooter}>
      <div className={styles.footerMain}>
        <div className={styles.footerGroup}>
          <p className={styles.footerHeading}>Navigate</p>
          <nav aria-label="Footer">
            <a href="#top">Home</a>
            {sections.map(({id, label}) => (
              <button key={id} type="button" data-slot="navigation-link" onClick={() => onViewChange(id)}>{label}</button>
            ))}
            <a href="#reading-title">Books</a>
          </nav>
        </div>
        <div className={styles.footerGroup}>
          <p className={styles.footerHeading}>Connect</p>
          <SocialLinks />
        </div>
      </div>
      <div className={styles.footerBottom}>
        {/* <span>© 2026 {profile.name}. All rights reserved.</span> */}
        <span className={styles.signature}>Akshit</span>
      </div>
    </footer>
  );
}
