import { motion } from "framer-motion";
import { profile } from "@/lib/content";
import styles from "./portfolio.module.css";

export function BookingCard() {
  return (
    <motion.a
      className={styles.bookingCard}
      href={profile.booking}
      target="_blank"
      rel="noopener noreferrer"
      data-sound="open"
      aria-label="Hiring or starting a project? Book a 30-minute call with Akshit on Cal.com (opens in a new tab)"
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.16, ease: "easeInOut" }}
    >
      <svg className={styles.calendar} viewBox="0 0 60 64" fill="none" aria-hidden="true">
        <rect x="3" y="10" width="54" height="51" rx="9" fill="#d6d6d6" stroke="#0002" />
        <rect x="3" y="7" width="54" height="51" rx="9" fill="white" stroke="#0002" />
        <path d="M3 16a9 9 0 0 1 9-9h36a9 9 0 0 1 9 9v5H3Z" fill="#222" />
        <path d="M16 4v8m28-8v8" stroke="#111" strokeWidth="6" strokeLinecap="round" />
        <path d="M16 4v8m28-8v8" stroke="#bbb" strokeWidth="3" strokeLinecap="round" />
        <text x="30" y="46" textAnchor="middle" fill="#151515" fontSize="20"
          fontWeight="800" letterSpacing="-1.3">Cal.</text>
      </svg>
      <span className={styles.bookingCopy}>
        <strong>Hiring or starting a project?</strong>
        <span>Book a 30-min call <span aria-hidden="true">↗</span></span>
      </span>
    </motion.a>
  );
}
