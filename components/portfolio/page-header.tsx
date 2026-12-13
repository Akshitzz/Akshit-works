"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SoundToggle } from "@/components/ui/sound";
import { ThemeSwitch } from "./theme-switch";
import styles from "./pages.module.css";

const links = [
  ["/", "Home"], ["/work", "Work"], ["/projects", "Projects"], ["/blog", "Blog"],
];

export function PageHeader() {
  const path = usePathname();
  return (
    <header className={styles.header}>
      <nav aria-label="Portfolio">
        {links.map(([href, label]) => (
          <Link href={href} key={href} data-sound="select"
            aria-current={path === href || path.startsWith(href + "/") ? "page" : undefined}>
            {label}
          </Link>
        ))}
      </nav>
      <SoundToggle />
      <ThemeSwitch />
    </header>
  );
}
