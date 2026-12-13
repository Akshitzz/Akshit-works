import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Story } from "@/components/portfolio/story";
import { blogs } from "@/lib/blog";

export function generateStaticParams() {
  return blogs.map(({ slug }) => ({ slug }));
}

async function getPost({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  return blogs.find(post => post.slug === slug) ?? notFound();
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">) {
  const post = await getPost(props);
  return { title: post.title, description: post.dek };
}

export default function BlogPost(props: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<p role="status">Loading article…</p>}>
      <Article {...props} />
    </Suspense>
  );
}

async function Article(props: PageProps<"/blog/[slug]">) {
  return <Story item={await getPost(props)} />;
}
