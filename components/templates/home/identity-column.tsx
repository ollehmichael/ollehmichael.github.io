import SectionNav from '@/components/templates/home/section-nav';
import { SITE } from '@/lib/site';

/** The pinned left column: who this is, the section nav, and where to find him. */
export default function IdentityColumn() {
  return (
    <aside className="sticky top-0 flex h-screen flex-col pt-[72px] pb-10 max-[961px]:static max-[961px]:h-auto max-[961px]:gap-7 max-[961px]:pt-12 max-[961px]:pb-2">
      <h1 className="text-ink text-[clamp(34px,3vw,42px)] leading-none font-bold tracking-[-0.04em]">
        {SITE.name}
      </h1>
      <p className="text-ink mt-3.5 text-[16.5px] font-medium tracking-[-0.01em]">
        {SITE.title}
      </p>
      <p className="mt-3 max-w-[30ch] text-[15px]">{SITE.line}</p>
      <SectionNav />
      <div className="mt-auto flex flex-wrap gap-5 pt-8 text-[14px] font-medium max-[961px]:mt-6 max-[961px]:pt-0">
        {SITE.socials.map(({ label, href }) => (
          <a key={label} href={href} className="hover:text-ink">
            {label}
          </a>
        ))}
        <span className="text-faint">{SITE.location}</span>
      </div>
    </aside>
  );
}
