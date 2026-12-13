import { ProjectBoard } from "@/components/portfolio/collection";
import styles from "@/components/portfolio/pages.module.css";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <>
      <header className={styles.intro}>
        <h1>Projects</h1>
        <p>What I’ve been building and how it works.</p>
      </header>
      <ProjectBoard />
    </>
  );
}
