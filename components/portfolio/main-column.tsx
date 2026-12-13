import Link from "next/link";
import { useRef } from "react";
import { motion } from "framer-motion";
import { ContentSwitch } from "./content-switch";
import { Centerpiece } from "./centerpiece";
import { experience, sectionPages, type ViewId } from "@/lib/content";
import { projects } from "@/lib/projects";
import { blogs } from "@/lib/blog";
import { BlogList, ExperienceList, ProjectBoard } from "./collection";
import styles from "./portfolio.module.css";

const columns = 12;
const sectionCopy = {
  experience: "Experience",
  projects: "Selected work",
  blogs: "Blogs",
  grid: "Pixel playground",
};
const sectionItems = { experience, projects, blogs };

type MainColumnProps = {
  view: ViewId;
  layout: "grid" | "list";
  cells: boolean[];
  onLayoutChange: (layout: "grid" | "list") => void;
  onPaintCell: (index: number, value: boolean) => void;
  onClearGrid: () => void;
};

export function MainColumn({
  view,
  layout,
  cells,
  onLayoutChange,
  onPaintCell,
  onClearGrid,
}: MainColumnProps) {
  const copy = sectionCopy[view];
  const filledCells = cells.filter(Boolean).length;

  return (
    <section className={styles.mainColumn} aria-label="Portfolio">
      <Centerpiece />

      <section className={styles.workSection} id="work" tabIndex={-1} aria-labelledby="work-title">
        <div className={styles.workHeader}>
          <div>
            <h2 className={styles.workTitle} id="work-title" aria-live="polite">
              <span key={view}>{copy}</span>
            </h2>
            {view === "grid" && <p className={styles.workNote}>Drag to draw or erase.</p>}
          </div>
          <div className={styles.workControls}>
            {view === "projects" ? (
              <div className={styles.viewToggle} role="group" aria-label="Project layout">
                {(["grid", "list"] as const).map(option => (
                  <button key={option} type="button" data-slot="tabs-trigger"
                    data-sound={layout === option ? "none" : "tick"} onClick={() => onLayoutChange(option)} aria-pressed={layout === option}>
                    {option === "grid" ? "Grid" : "List"}
                    {layout === option && <motion.span layoutId="project-view" aria-hidden="true"
                      transition={{ duration: .22, ease:"easeInOut" }} />}
                  </button>
                ))}
              </div>
            ) : null}
            {view === "grid" ? (
              <button className={styles.clearButton} data-slot="canvas-clear" type="button" onClick={onClearGrid}>Clear canvas</button>
            ) : null}
            <span className={styles.itemCount}>
              {view === "grid"
                ? `${String(filledCells).padStart(2, "0")} / ${String(columns * 8).padStart(2, "0")}`
                : String(sectionItems[view].length).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className={styles.panelStack}>
          <ContentSwitch viewKey={view}>
            {view === "projects" ? <ProjectBoard layout={layout} /> : null}
            {view === "experience" ? <ExperienceList /> : null}
            {view === "blogs" ? <BlogList /> : null}
            {view === "grid" ? <DrawGrid cells={cells} onPaint={onPaintCell} /> : null}
          </ContentSwitch>
        </div>
        {view !== "grid" && (
          <Link className={styles.moreLink} href={sectionPages[view].href}>
            {sectionPages[view].action} <span aria-hidden="true">→</span>
          </Link>
        )}
      </section>
    </section>
  );
}

function DrawGrid({ cells, onPaint }: { cells: boolean[]; onPaint: (index: number, value: boolean) => void }) {
  const isPainting = useRef(false);
  const paintValue = useRef(true);

  return (
    <div
      className={styles.drawCanvas}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      onPointerUp={() => { isPainting.current = false; }}
      onPointerCancel={() => { isPainting.current = false; }}
      onPointerLeave={() => { isPainting.current = false; }}
      role="group"
      aria-label="Interactive drawing grid"
    >
      {cells.map((filled, index) => (
        <button
          className={`${styles.drawCell} ${filled ? styles.drawCellFilled : ""}`}
          type="button"
          key={index}
          aria-label={`Cell ${index + 1}${filled ? ", filled" : ", empty"}`}
          aria-pressed={filled}
          data-sound="key"
          onPointerDown={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) {
              event.currentTarget.releasePointerCapture(event.pointerId);
            }
            isPainting.current = true;
            paintValue.current = !filled;
            onPaint(index, !filled);
          }}
          onPointerEnter={() => { if (isPainting.current) onPaint(index, paintValue.current); }}
          onClick={(event) => { if (event.detail === 0) onPaint(index, !filled); }}
        />
      ))}
    </div>
  );
}
