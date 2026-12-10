import TechLogo from '@/components/atoms/tech-logo';
import type { Project } from '@/lib/projects';
import { techStack } from '@/lib/techStack';

interface TechStackProps {
  project: Project;
}

/** The project's technologies as logo chips, one row per area. Nothing when it lists none. */
export default function TechStack({ project }: TechStackProps) {
  const groups = techStack(project);
  if (groups.length === 0) return null;
  return (
    <div className="border-line mt-[22px] flex flex-col gap-2 border-t pt-3.5">
      {groups.map((group) => (
        <div
          key={group.area}
          className="grid grid-cols-[64px_minmax(0,1fr)] items-start gap-2.5"
        >
          <span className="text-faint pt-[7px] text-[12.5px]">
            {group.label}
          </span>
          <ul aria-label={group.label} className="flex flex-wrap gap-[5px]">
            {group.techs.map((tech) => (
              <li
                key={tech.key}
                className="bg-track text-ink inline-flex items-center gap-[7px] rounded-lg py-[3px] pr-2.5 pl-[3px] text-[13px] leading-none font-medium"
              >
                <TechLogo name={tech.name} image={tech.image} size={22} />
                {tech.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
