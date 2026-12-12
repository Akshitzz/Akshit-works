import { useRef } from "react";
import { motion } from "framer-motion";
import { ContentSwitch } from "./content-switch";
import { Centerpiece } from "./centerpiece";
import { blogs, experience, projects, type Project, type ViewId } from "@/lib/content";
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
  selectedProject: Project | null;
  cells: boolean[];
  onLayoutChange: (layout: "grid" | "list") => void;
  onProjectOpen: (index: string) => void;
  onProjectClose: () => void;
  onPaintCell: (index: number, value: boolean) => void;
  onClearGrid: () => void;
};

export function MainColumn({
  view,
  layout,
  selectedProject,
  cells,
  onLayoutChange,
  onProjectOpen,
  onProjectClose,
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
            {view === "projects" && !selectedProject ? (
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
          <ContentSwitch viewKey={selectedProject?.index ?? view + layout}>
            {view === "projects" && selectedProject ? (
              <ProjectDetail project={selectedProject} onClose={onProjectClose} />
            ) : null}
            {view === "projects" && !selectedProject ? (
              <ProjectBoard layout={layout} onProjectOpen={onProjectOpen} />
            ) : null}
            {view === "experience" ? <ExperienceList /> : null}
            {view === "blogs" ? <BlogList /> : null}
            {view === "grid" ? <DrawGrid cells={cells} onPaint={onPaintCell} /> : null}
          </ContentSwitch>
        </div>
      </section>
    </section>
  );
}

function ProjectBoard({ layout, onProjectOpen }: { layout: "grid" | "list"; onProjectOpen: (index: string) => void }) {
  if (layout === "list") {
    return (
      <ul className={styles.projectList}>
        {projects.map((project) => (
          <li key={project.index}>
            <button type="button" data-sound="open" onClick={() => onProjectOpen(project.index)}>
              <span className={styles.projectListIndex}>{project.index}</span>
              <span className={styles.projectListTitle}>{project.title}</span>
              <span className={styles.projectListDescription}>{project.blurb}</span>
              <span className={styles.projectListYear}>{project.year}</span>
              <span aria-hidden="true">↗</span>
            </button>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className={styles.projectGrid}>
      {projects.map((project) => (
        <motion.button
          whileHover={{ y: -3 }} whileTap={{ scale: .96 }}
          className={styles.projectCard}
          data-sound="open"
          type="button"
          key={project.index}
          onClick={() => onProjectOpen(project.index)}
          aria-label={`View ${project.title}: ${project.blurb}`}
        >
          <span className={`${styles.projectVisual} ${styles[`motif${project.motif[0].toUpperCase()}${project.motif.slice(1)}`]}`} aria-hidden="true">
            <span className={styles.visualStamp}>{project.index}</span>
            <span className={styles.visualShape} />
            <span className={styles.visualCaption}>{project.year}</span>
          </span>
          <span className={styles.projectInfo}>
            <span className={styles.projectName}>{project.title}</span>
            <span className={styles.projectArrow} aria-hidden="true">↗</span>
            <span className={styles.projectBlurb}>{project.blurb}</span>
          </span>
        </motion.button>
      ))}
    </div>
  );
}

function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <article className={styles.projectDetail}>
      <button className={styles.backButton} data-slot="project-close" type="button" onClick={onClose}><span aria-hidden="true">←</span> All projects</button>
      <div className={`${styles.detailVisual} ${styles[`motif${project.motif[0].toUpperCase()}${project.motif.slice(1)}`]}`} aria-hidden="true">
        <span className={styles.detailIndex}>{project.index}</span>
        <span className={styles.visualShape} />
      </div>
      <div className={styles.detailCopy}>
        <p className={styles.eyebrow}>Project / {project.year}</p>
        <h3>{project.title}</h3>
        <p>{project.blurb}</p>
        <div className={styles.detailStat}><strong>{project.stat}</strong><span>{project.statLabel}</span></div>
      </div>
    </article>
  );
}

function ExperienceList() {
  return (
    <ol className={styles.experienceList}>
      {experience.map((item, index) => (
        <li key={item.span}>
          <span className={styles.timelineIndex}>{String(index + 1).padStart(2, "0")}</span>
          <div className={styles.timelineContent}>
            <div className={styles.timelineTopline}><h3>{item.place}</h3><span>{item.span}</span></div>
            <p className={styles.timelineRole}>{item.role}</p>
            <p className={styles.timelineDetail}>{item.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function BlogList() {
  return (
    <ol className={styles.blogList}>
      {blogs.map((blog, index) => (
        <li key={blog.title}>
          <span className={styles.blogIndex}>{String(index + 1).padStart(2, "0")}</span>
          <div><h3>{blog.title}</h3><p>{blog.dek}</p></div>
          <span className={styles.blogTime}>{blog.time}</span>
        </li>
      ))}
    </ol>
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
