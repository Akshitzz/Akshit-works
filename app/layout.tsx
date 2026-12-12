import type { Metadata } from "next";
import localFont from "next/font/local";
import { SoundEffects } from "@/components/ui/sound";
import { profile } from "@/lib/content";
import "./globals.css";

const schibsted = localFont({
  src: "./SchibstedGrotesk.ttf",
  weight: "400 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: "Akshit Sachdeva’s experience, projects, blogs and reading list.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={schibsted.className}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          (() => {
            let dark = matchMedia("(prefers-color-scheme: dark)").matches;
            try {
              const saved = localStorage.getItem("portfolio-theme");
              if (saved === "light" || saved === "dark") dark = saved === "dark";
            } catch {}
            document.documentElement.classList.toggle("dark", dark);
            document.documentElement.dataset.theme = dark ? "dark" : "light";
          })();
        ` }} />
      </head>
      <body>
        <SoundEffects>{children}</SoundEffects>
      </body>
    </html>
  );
}
