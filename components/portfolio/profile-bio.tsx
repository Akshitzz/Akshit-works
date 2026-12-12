import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/lib/content";
import styles from "./portfolio.module.css";
import bio from "./profile-bio.module.css";

export function ProfileBio() {
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState(false);
  const reduced = useReducedMotion();

  return (
    <p className={styles.profileBio}>
      I like messing with{" "}
      <button
        type="button"
        className={bio.topic}
        data-sound="key"
        title="Cycle through my interests"
        aria-label={`${profile.interests[index]} — show next interest`}
        onClick={() => setIndex((current) => (current + 1) % profile.interests.length)}
      >
        <span className={bio.words} aria-live="polite" aria-atomic="true">
          {profile.interests.map((word, i) => (
            <motion.span
              key={word}
              aria-hidden={i !== index}
              initial={false}
              animate={{ opacity: i === index ? 1 : 0, y: reduced || i === index ? 0 : "35%" }}
              transition={{ duration: reduced ? 0 : 0.18, ease: "easeInOut" }}
            >
              {word}
            </motion.span>
          ))}
        </span>
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8"
          strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m5 6-4 4 4 4m10-8 4 4-4 4M12 3 8 17" />
        </svg>
      </button>
      , building cool stuff, and spending way too long on{" "}
      <button
        type="button"
        className={bio.details}
        aria-pressed={liked}
        data-sound="chirp"
        onClick={() => setLiked((current) => !current)}
      >
        tiny details
        <motion.svg
          viewBox="0 0 13 11"
          fill="currentColor"
          aria-hidden="true"
          initial={false}
          animate={{ scale: liked && !reduced ? [1, 1.35, 1] : 1 }}
          transition={{ duration: 0.32, ease: "easeInOut" }}
        >
          <path d="M2 0h3v1h1v1h1V1h1V0h3v1h1v1h1v3h-1v1h-1v1h-1v1H9v1H8v1H7v1H6v-1H5V9H4V8H3V7H2V6H1V5H0V2h1V1h1Z" />
        </motion.svg>
      </button>
      .
    </p>
  );
}
