import Image from "next/image";
import styles from "./centerpiece.module.css";

// Coordinates follow the stars and the disk in the original 1200 × 675 image.
const stars = [
  [57, 282], [178, 312], [304, 197], [197, 470], [367, 5],
  [445, 117], [403, 363], [542, 259], [89, 126], [239, 237],
  [142, 379], [507, 61], [593, 176], [348, 342], [118, 205],
];

export function Centerpiece() {
  return (
    <div className={styles.stage}>
      <div className={styles.frame}>
        <div className={styles.scene}>
          <Image
            src="/space.jpg"
            alt="A bright disk of light curving around a black hole against a field of stars"
            width={1200}
            height={675}
            loading="eager"
            unoptimized
          />
          <svg viewBox="0 0 1200 675" aria-hidden="true" focusable="false">
            <defs>
              <radialGradient id="starlight">
                <stop stopColor="white" />
                <stop offset=".22" stopColor="#e6eeff" stopOpacity=".72" />
                <stop offset="1" stopColor="#a4beff" stopOpacity="0" />
              </radialGradient>
            </defs>
            {stars.map(([x, y], index) => (
              <circle key={x} className={styles.star} cx={x} cy={y} r={4 + index % 4}
                fill="url(#starlight)" style={{ animationDelay: `-${index * 1.31}s` }} />
            ))}
            <g className={styles.streams} fill="none" stroke="#e7eeff" strokeLinecap="round">
              <path pathLength="100" d="M510 413 Q316 516 493 470 C720 420 1004 338 1230 276" />
              <path pathLength="100" d="M408 455 C148 603 294 554 688 474 Q990 411 1230 325" />
              <path pathLength="100" d="M295 504 C-29 687 359 600 694 530 Q1025 452 1230 383" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
