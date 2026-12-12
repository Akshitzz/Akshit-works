import { motion } from "framer-motion";
import Image from "next/image";
import { profile, sections, type ViewId } from "@/lib/content";
import { BookingCard } from "./booking-card";
import { ProfileBio } from "./profile-bio";
import styles from "./portfolio.module.css";

export function ProfileSidebar({
  view,
  onViewChange,
}: {
  view: ViewId;
  onViewChange: (view: ViewId) => void;
}) {
  return (
    <aside className={styles.profileRail}>
      <section className={styles.profileCard} aria-labelledby="profile-name">
        <div className={styles.profileTopline}>
          <Image
            className={styles.portrait}
            src={profile.photo}
            alt={profile.name}
            width={80}
            height={80}
            loading="eager"
          />
          <span className={styles.profileLine} aria-hidden="true" />
        </div>
        <div>
          <h1 className={styles.profileName} id="profile-name">{profile.name}</h1>
          <p className={styles.profileRole}>{profile.role}</p>
          <ProfileBio />
        </div>
      </section>

      <nav className={styles.sectionNav} aria-label="Portfolio sections">
        <p className={styles.eyebrow}>Explore</p>
        <ul>
          {sections.map((section, index) => {
            const active = view === section.id;
            return (
              <li key={section.id}>
                <button
                  className={`${styles.navButton} ${active ? styles.navButtonActive : ""}`}
                  type="button"
                  data-slot="tabs-trigger"
                  data-sound="select"
                  aria-pressed={active}
                  aria-controls="work"
                  onClick={() => onViewChange(section.id)}
                >
                  {active && (
                    <motion.span aria-hidden="true" className={styles.navHighlight}
                      layoutId="active-section" transition={{ duration: .25, ease: "easeInOut" }} />
                  )}
                  <span className={styles.navIndex}>{String(index + 1).padStart(2, "0")}</span>
                  <span>{section.label}</span>
                  <span className={styles.navArrow} aria-hidden="true">↗</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <BookingCard />
    </aside>
  );
}
