"use client";

import { useState } from "react";
import { blogs } from "@/lib/blog";
import { ContentSwitch } from "./content-switch";
import { BlogList } from "./collection";
import styles from "./collection.module.css";

const filters = ["All", ...new Set(blogs.map(post => post.category))];

export function BlogFilter() {
  const [category, setCategory] = useState("All");

  return (
    <>
      <div role="group" aria-label="Filter posts" className={styles.filters}>
        {filters.map(topic => (
          <button type="button" key={topic} aria-pressed={category === topic} data-sound="select"
            onClick={() => setCategory(topic)}>
            {topic} <small>{topic === "All" ? blogs.length : blogs.filter(blog => blog.category === topic).length}</small>
          </button>
        ))}
      </div>
      <ContentSwitch viewKey={category}><BlogList category={category} /></ContentSwitch>
    </>
  );
}
