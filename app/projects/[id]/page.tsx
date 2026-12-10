import ProjectDetailsView from '@/components/templates/project-details/project-details';
import {
  getProject,
  projectFacts,
  shortTitle,
  visibleProjects,
} from '@/lib/portfolio';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

/** Static export: one page per shown project, and nothing else. */
export const dynamicParams = false;

export function generateStaticParams(): { id: string }[] {
  return visibleProjects().map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const project = getProject((await params).id);
  return project
    ? { title: shortTitle(project), description: projectFacts(project).line }
    : {};
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = getProject((await params).id);
  if (!project) notFound();
  return <ProjectDetailsView project={project} />;
}
