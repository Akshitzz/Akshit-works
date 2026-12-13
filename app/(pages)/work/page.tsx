import { ExperienceList } from "@/components/portfolio/collection";
import styles from "@/components/portfolio/pages.module.css";

export const metadata = { title: "Work experience" };

export default function WorkPage() {
  return (
    <>
      <header className={styles.intro}>
        <h1>Work experience</h1>
        <p>My roles, projects and the tools I’ve worked with.</p>
      </header>
      <ExperienceList detailed />
    </>
  );
}
