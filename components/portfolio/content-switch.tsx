import { useLayoutEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "framer-motion";

type Props = {
  viewKey: string;
  children: ReactNode;
};

function Panel({ children }: { children: ReactNode }) {
  const present = useIsPresent();
  return <div inert={!present}>{children}</div>;
}

export function ContentSwitch({ viewKey, children }: Props) {
  const reduced = useReducedMotion();
  const frame = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  // Measure only the natural content height, never the animated container.
  // Interrupted switches then continue from the current on-screen height.
  useLayoutEffect(() => {
    const outer = frame.current;
    const inner = content.current;
    if (!outer || !inner || reduced) return;

    const syncHeight = () => {
      outer.style.height = `${inner.getBoundingClientRect().height}px`;
    };
    syncHeight();
    const observer = new ResizeObserver(syncHeight);
    observer.observe(inner);
    return () => {
      observer.disconnect();
      outer.style.removeProperty("height");
    };
  }, [reduced]);

  return (
    <div ref={frame} style={{ transition: "height .32s ease-in-out" }}>
      <div ref={content} style={{ position: "relative" }}>
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={viewKey}
            initial={reduced ? false : { opacity: 0, y: 6, filter: "blur(3px)" }}
            animate={{
              opacity: 1, y: 0, filter: "none",
              transition: { duration: reduced ? 0 : .21, delay: reduced ? 0 : .08, ease: "easeOut" },
            }}
            exit={reduced ? { opacity: 0, transition: { duration: 0 } } : {
              opacity: 0, filter: "blur(3px)",
              transition: { duration: .15, ease: "easeIn" },
            }}
          >
            <Panel>{children}</Panel>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
