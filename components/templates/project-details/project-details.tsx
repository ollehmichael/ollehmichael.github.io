import FactsColumn from '@/components/templates/project-details/facts-column';
import Gallery from '@/components/templates/project-details/gallery';
import Lessons from '@/components/templates/project-details/lessons';
import Pager from '@/components/templates/project-details/pager';
import Story from '@/components/templates/project-details/story';
import { caseStudy } from '@/lib/caseStudies';
import { lessonItems, storyBlocks } from '@/lib/markup';
import { galleryImages, pager } from '@/lib/portfolio';
import type { Project } from '@/lib/projects';
import type { ReactNode } from 'react';

interface ProjectDetailsViewProps {
  project: Project;
}

interface SectionProps {
  title: string;
  children: ReactNode;
}

/** A part of the story, told apart by its heading and the hairline after it, never by a box. */
function Section({ title, children }: SectionProps) {
  return (
    <section className="mb-[34px]">
      <h2 className="text-ink after:bg-line mb-3 flex items-center gap-[14px] text-[15px] font-semibold tracking-[-0.01em] after:h-px after:flex-1 after:content-['']">
        {title}
      </h2>
      {children}
    </section>
  );
}

/**
 * A project's page. Left: the project at a glance. Right: screenshots, the story, the takeaways and
 * the way to the neighbouring projects.
 */
export default function ProjectDetailsView({
  project,
}: ProjectDetailsViewProps) {
  const images = galleryImages(project);
  const blocks = storyBlocks(project.fullDescription);
  const lessons = lessonItems(project.lessons);
  const { prev, next } = pager(project.id);

  return (
    <div className="mx-auto grid max-w-[1240px] grid-cols-[340px_minmax(0,1fr)] gap-16 px-[clamp(20px,5vw,64px)] max-[1201px]:grid-cols-[320px_minmax(0,1fr)] max-[1201px]:gap-14 max-[961px]:grid-cols-[minmax(0,1fr)] max-[961px]:gap-0">
      <aside>
        <FactsColumn project={project} />
      </aside>
      <main className="pt-14 pb-10 max-[961px]:pt-7 max-[961px]:pb-8">
        {images.length > 0 && (
          <Gallery key={project.id} images={images} title={project.title} />
        )}
        {blocks.length > 0 && (
          <Section title={'The story'}>
            <Story blocks={blocks} diagram={caseStudy(project.id)?.diagram} />
          </Section>
        )}
        {lessons.length > 0 && (
          <Section title={'What I took away'}>
            <Lessons lessons={lessons} />
          </Section>
        )}
        <Pager prev={prev} next={next} />
      </main>
    </div>
  );
}
