import { SiteFooter } from "@/components/portfolio/site-footer";
import { PageHeader } from "@/components/portfolio/page-header";
import styles from "@/components/portfolio/pages.module.css";

export default function PagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageHeader />
      <main className={styles.page}>{children}</main>
      <SiteFooter />
    </>
  );
}
