import { BlogFilter } from "@/components/portfolio/blog-filter";
import styles from "@/components/portfolio/pages.module.css";

export const metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <>
      <header className={styles.intro}>
        <h1>Blog</h1>
        <p>Notes on design, engineering and the details in between.</p>
      </header>
      <BlogFilter />
    </>
  );
}
