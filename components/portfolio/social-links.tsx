import { profile } from "@/lib/content";
import styles from "./portfolio.module.css";

export function SocialLinks() {
  return (
    <nav aria-label="Social links" className={styles.socialLinks}>
      <a className={styles.social} href={profile.linkedin} aria-label="Akshit on LinkedIn" title="LinkedIn">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="#0A66C2" aria-hidden="true">
          <circle cx="5" cy="5" r="2.1" />
          <path d="M3 9h4v12H3zm6 0h4v1.6C15 7.4 21 8 21 14v7h-4v-6c0-4-4-4-4 0v6H9z" />
        </svg>
      </a>
      <a className={styles.social} href={profile.github} aria-label="GitHub" title="GitHub">
        <svg viewBox="0 0 24 24" width="19" height="19" fill="light-dark(black, white)" aria-hidden="true">
          <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.8-.25.8-.56v-2.16c-3.24.7-3.92-1.37-3.92-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.7.08-.7 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.41-1.27.74-1.56-2.58-.29-5.3-1.29-5.3-5.74 0-1.27.46-2.31 1.2-3.12-.12-.29-.52-1.47.12-3.07 0 0 .98-.31 3.2 1.19a11.2 11.2 0 0 1 5.83 0c2.22-1.5 3.2-1.19 3.2-1.19.64 1.6.24 2.78.12 3.07a4.5 4.5 0 0 1 1.2 3.12c0 4.46-2.72 5.44-5.31 5.73.42.36.79 1.07.79 2.16v3.17c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
        </svg>
      </a>
      <a className={styles.social} href={profile.leetcode} aria-label="Akshit on LeetCode" title="LeetCode">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path fill="#FFA116" d="M5.3 9.3 8 6.6a6.25 6.25 0 0 1 8.84 0l2.7 2.7a1.5 1.5 0 0 1-2.12 2.12l-2.7-2.7a3.25 3.25 0 0 0-4.6 0l-2.7 2.7zm2.12 6.72 2.7 2.7a3.25 3.25 0 0 0 4.6 0l2.7-2.7a1.5 1.5 0 0 1 2.12 2.12l-2.7 2.7a6.25 6.25 0 0 1-8.84 0l-2.7-2.7z" />
          <path fill="light-dark(#18181b, white)" d="M13.6 1a1.5 1.5 0 0 1 2.12 2.12l-8.3 8.3a3.25 3.25 0 0 0 0 4.6l2.7 2.7A1.5 1.5 0 0 1 8 20.84l-2.7-2.7a6.25 6.25 0 0 1 0-8.84z" />
          <rect x="11" y="12.25" width="12" height="3" rx="1.5" fill="#939393" />
        </svg>
      </a>
      <a className={styles.social} href={`mailto:${profile.email}`}
        aria-label={`Email Akshit at ${profile.email}`} title={profile.email}>
        <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
          <path fill="#4285F4" d="M1 6.75 6 10.5v10H2.7A1.7 1.7 0 0 1 1 18.8Z" />
          <path fill="#34A853" d="M23 6.75 18 10.5v10h3.3a1.7 1.7 0 0 0 1.7-1.7Z" />
          <path fill="#EA4335" d="M6 4.65 12 9.15 18 4.65v5.85L12 15l-6-4.5Z" />
          <path fill="#C5221F" d="M1 6.75V6.1a2.6 2.6 0 0 1 4.16-2.08L6 4.65v5.85Z" />
          <path fill="#FBBC04" d="M23 6.75V6.1a2.6 2.6 0 0 0-4.16-2.08L18 4.65v5.85Z" />
        </svg>
      </a>
    </nav>
  );
}
