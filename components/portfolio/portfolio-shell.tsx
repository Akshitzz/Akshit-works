"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { profile, projects, sections, type Project, type ViewId } from "@/lib/content";
import { SoundToggle } from "@/components/ui/sound";
import { MainColumn } from "./main-column";
import { PersonalSidebar } from "./personal-sidebar";
import { ProfileSidebar } from "./profile-sidebar";
import { SocialLinks } from "./social-links";
import { ThemeSwitch } from "./theme-switch";
import { SiteFooter } from "./site-footer";
import styles from "./portfolio.module.css";

const columns = 12;
const rows = 8;

function initialCells() {
  return Array.from({ length: columns * rows }, (_, index) => {
    const column = index % columns;
    const row = Math.floor(index / columns);
    return column === Math.floor(columns / 2) || row === Math.floor(rows / 2);
  });
}

export function PortfolioShell() {
  const [view, setView] = useState<ViewId>(sections[0].id);
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [cells, setCells] = useState<boolean[]>(initialCells);

  function changeView(nextView: ViewId, fromFooter = false) {
    setView(nextView);
    setSelectedProject(null);
    const work = document.getElementById("work");
    if (!work) return;
    if (fromFooter) work.focus({ preventScroll: true });
    const top = work.getBoundingClientRect().top;
    if (fromFooter || top < 0 || top > window.innerHeight - 150) {
      work.scrollIntoView({ block: "start" });
    }
  }

  function paintCell(index: number, value: boolean) {
    setCells((current) => {
      if (current[index] === value) return current;
      const next = current.slice();
      next[index] = value;
      return next;
    });
  }

  function openProject(index: string) {
    setSelectedProject(projects.find((project) => project.index === index) ?? null);
  }

  return (
    <MotionConfig reducedMotion="user">
      <a className={styles.skipLink} href="#main-content">Skip to content</a>
      <div className={styles.siteFrame} id="top">
        <header className={styles.masthead}>
          <a className={styles.wordmark} href="#top">{profile.name}</a>
          <div className={styles.headerActions}>
            <SocialLinks />
            <SoundToggle />
            <ThemeSwitch />
          </div>
        </header>

        <main className={styles.siteLayout} id="main-content">
          <ProfileSidebar view={view} onViewChange={changeView} />
          <MainColumn
            view={view}
            layout={layout}
            selectedProject={selectedProject}
            cells={cells}
            onLayoutChange={setLayout}
            onProjectOpen={openProject}
            onProjectClose={() => setSelectedProject(null)}
            onPaintCell={paintCell}
            onClearGrid={() => setCells(Array.from({ length: columns * rows }, () => false))}
          />
          <PersonalSidebar />
        </main>

      </div>
      <SiteFooter onViewChange={next => changeView(next, true)} />
    </MotionConfig>
  );
}
