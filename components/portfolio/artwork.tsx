import type { Project } from "@/lib/projects";
import type { Post } from "@/lib/blog";
import styles from "./collection.module.css";

function Terminal() {
  return (
    <>
      <rect x="100" y="19" width="160" height="106" rx="9" />
      <path d="M100 40h160M115 29h1m8 0h1m8 0h1M120 60l10 8-10 8m17 0h21m-38 14h42m-42 12h70" />
      <path strokeDasharray="4 5" d="M100 73H61m199 0h39M179 125v14" />
      {[44, 316].map(x => <g key={x}><circle cx={x} cy="73" r="17" /><circle cx={x} cy="73" r="6" /></g>)}
      <rect x="189" y="54" width="91" height="55" rx="6" fill="var(--sheet)" />
      <path d="M202 68h29m7 0h27m-63 12h20m7 0h21m-48 12h57M80 139h199" />
    </>
  );
}

function StudentLibrary() {
  return (
    <>
      <g transform="rotate(-9 136 78)">
        <rect x="89" y="16" width="96" height="120" rx="7" />
        <path d="M105 35h41m-41 14h60m-60 14h60m-60 14h32m-32 22h30m-30 13h51" />
      </g>
      <rect x="149" y="24" width="92" height="115" rx="7" fill="var(--sheet)" />
      <path d="M165 44h35m-35 17h59m-59 13h41m-41 31h59m-59 13h44" />
      <path d="M226 45h58a8 8 0 0 1 8 8v31a8 8 0 0 1-8 8h-31l-17 14V92h-10a8 8 0 0 1-8-8V53a8 8 0 0 1 8-8Z" fill="var(--sheet)" />
      {[240, 255, 270].map(x => <circle key={x} cx={x} cy="69" r="2.5" fill="currentColor" />)}
    </>
  );
}

const projectCovers = {
  pikka: Terminal,
  "mmdu-social": StudentLibrary,
  "manzil-ai": Campus,
} satisfies Record<Project["slug"], () => React.ReactNode>;

function Campus() {
  return (
    <>
      <path d="M116 48l64-32 64 32-64 31zM140 60v26q39 26 80 0V60m19-10v31m-3 6 3-6 3 6M148 90v12m64-12v12M180 48l59 7" />
      <path d="M180 102v12M75 109V91h48m114 0h48v18M75 72v16m210-16v16" strokeDasharray="4 5" />
      {[75,180,285].map(x => (
        <g key={x} transform={`translate(${x} 126)`}>
          <rect x="-36" y="-14" width="72" height="28" rx="5" />
          <circle cx="-22" cy="0" r="6" />
          <path d="M-9-3h34M-9 4H9" />
        </g>
      ))}
      {[75,285].map(x => <g key={x} transform={`translate(${x} 54)`}><circle r="17"/><path d="m-7 0 5 5 10-11"/></g>)}
    </>
  );
}

function Sketch({ slug }: { slug: Post["slug"] }) {
  switch (slug) {
    case "engineering-taste":
      return (
        <>
          <path d="M44 125C103 125 113 34 180 34S252 125 316 125" strokeWidth="3" />
          <path strokeDasharray="4 5" d="M44 34v91h272V34H44" />
          <path d="M113 34h139" />
          {[113, 252].map(x => <circle key={x} cx={x} cy="34" r="5" fill="var(--sheet)" />)}
          {[[44, 125], [180, 34], [316, 125]].map(([x, y]) => (
            <rect key={x} x={x - 6} y={y - 6} width="12" height="12" fill="var(--sheet)" />
          ))}
          <path d="M192 48l6 45 9-13 11 19 8-5-11-18 17-1z" fill="var(--sheet)" strokeWidth="2" />
        </>
      );
    case "oltp-vs-olap":
      return (
        <>
          {[36, 212].map((x, side) => (
            <g key={x} transform={`translate(${x} 22)`}>
              {Array.from({ length: 25 }, (_, i) => {
                const col = i % 5;
                const row = Math.floor(i / 5);
                return <rect key={i} x={col * 23} y={row * 23} width="18" height="18" rx="3"
                  fill={(side ? col : row) === 2 ? "currentColor" : "none"} />;
              })}
            </g>
          ))}
          <path d="M162 77h34l-10-10m10 10-10 10" />
        </>
      );
    case "nextjs-performance":
      return (
        <>
          <path d="M40 12v130h280M40 25h280" />
          <path strokeDasharray="3 6" d="M110 12v130m70-130v130m70-130v130m70-130v130" />
          {[[42, 68], [110, 104], [110, 41], [151, 99], [250, 54]].map(([x, width], i) => (
            <rect key={i} x={x} y={35 + i * 21} width={width} height="12" rx="3"
              fill={i === 1 ? "currentColor" : "var(--sheet)"} />
          ))}
        </>
      );
  }
}

export function Artwork({ item }: { item: Project | Post }) {
  const project = "label" in item;
  const Cover = project ? projectCovers[item.slug] : null;
  return (
    <div
      className={styles.art}
      aria-hidden="true"
      style={project ? { viewTransitionName: `cover-${item.slug}` } : undefined}
    >
      <div className={styles.artText}>
        {project && <span>{item.label}</span>}
        <strong>{item.title}</strong>
      </div>
      <svg viewBox="0 0 360 156" fill="none" stroke="currentColor" strokeWidth="1.6"
        strokeLinecap="round" strokeLinejoin="round">
        {Cover && <Cover />}
        {!project && <Sketch slug={item.slug} />}
      </svg>
      <span className={styles.byline}>@Akshitzz</span>
    </div>
  );
}
