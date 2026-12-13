import { ViewTransition } from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SoundEffects } from "@/components/ui/sound";
import { profile } from "@/lib/content";
import "./globals.css";

const schibsted = localFont({
  src: "./SchibstedGrotesk.ttf",
  weight: "400 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: profile.name, template: `%s · ${profile.name}` },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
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
        <SoundEffects>
          <ViewTransition>{children}</ViewTransition>
        </SoundEffects>
        <Analytics />
      </body>
    </html>
  );
}
