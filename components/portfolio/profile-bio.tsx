import { useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { profile } from "@/lib/content";
import styles from "./portfolio.module.css";
import bio from "./profile-bio.module.css";

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function ProfileBio() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [liked, setLiked] = useState(false);
  const reduced = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );

  function nextInterest() {
    setIndex((current) => (current + 1) % profile.interests.length);
  }

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(nextInterest, 3200);
    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  const action = reduced ? "Show next interest" : paused ? "Resume animation" : "Pause animation";

  return (
    <p className={`${styles.profileBio} ${bio.paragraph}`}>
      I mess with{" "}
      <button
        type="button"
        className={bio.topic}
        data-sound="key"
        title={action}
        aria-label={`${profile.interests.join(" and ")}. ${action}`}
        onClick={() => reduced ? nextInterest() : setPaused((current) => !current)}
      >
        {profile.interests.map((word, i) => (
          <motion.span
            key={word}
            aria-hidden={i !== index}
            initial={false}
            animate={{
              opacity: i === index ? 1 : 0,
              filter: i === index || reduced ? "blur(0px)" : "blur(5px)",
            }}
            transition={{ duration: reduced ? 0 : 0.32, delay: !reduced && i === index ? 0.14 : 0, ease: "easeInOut" }}
          >
            {word}.
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7"
              strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {word === "AI harnesses" ? (
                <path d="M8 3Q9 10 15 11Q9 12 8 19Q7 12 1 11Q7 10 8 3ZM16 1v6m-3-3h6" />
              ) : (
                <path d="m5 6-4 4 4 4m10-8 4 4-4 4M12 3 8 17" />
              )}
            </svg>
          </motion.span>
        ))}
      </button>
      <br />
      I build cool stuff and spend way too long on{" "}
      <button
        type="button"
        className={bio.details}
        aria-pressed={liked}
        data-sound="chirp"
        onClick={() => setLiked((current) => !current)}
      >
        tiny details.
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
    </p>
  );
}
