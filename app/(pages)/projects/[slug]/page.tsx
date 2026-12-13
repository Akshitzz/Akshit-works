import { notFound } from "next/navigation";
import { Story } from "@/components/portfolio/story";
import { projects } from "@/lib/projects";

// Keep the thumbnail and its destination in one transition, even on a cold visit.
export const instant = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  return projects.find(project => project.slug === slug) ?? notFound();
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">) {
  const project = await getProject(props);
  return { title: project.title, description: project.description };
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  return <Story item={await getProject(props)} />;
}
