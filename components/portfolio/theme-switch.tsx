import { motion } from "framer-motion";
import styles from "./portfolio.module.css";

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  root.classList.toggle("dark", theme === "dark");
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {
    // Storage can be disabled. The current page still keeps the selection.
  }
}

export function ThemeSwitch() {
  return (
    <motion.button className={styles.themeSwitch} type="button" data-sound="swoosh" onClick={toggleTheme}
      whileTap={{scale: .96}} transition={{duration: .15, ease: "easeOut"}}>
      <span className={styles.moon}>
        <b>Switch to dark mode</b>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"
            fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
        </svg>
      </span>
      <span className={styles.sun}>
        <b>Switch to light mode</b>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>
        </svg>
      </span>
    </motion.button>
  );
}
