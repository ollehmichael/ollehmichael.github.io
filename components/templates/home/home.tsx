import About from '@/components/templates/home/about';
import CareerTimeline from '@/components/templates/home/career-timeline';
import IdentityColumn from '@/components/templates/home/identity-column';
import PortfolioList from '@/components/templates/home/portfolio-list';
import { SITE } from '@/lib/site';

const SECTION = 'scroll-mt-12 pb-[104px] max-[961px]:pb-[72px]';
/** Read by screen readers everywhere; shown only in the one-column layout. */
const HEADING =
  'sr-only text-ink font-mono text-[12.5px] leading-none font-medium tracking-[0.12em] uppercase max-[961px]:not-sr-only max-[961px]:mb-[18px]!';

/** The home page: a pinned identity column beside About, Career and Portfolio. */
export default function HomeView() {
  return (
    <div className="mx-auto grid max-w-[1280px] grid-cols-[272px_minmax(0,1fr)] gap-20 px-[clamp(20px,5vw,64px)] max-[961px]:grid-cols-1 max-[961px]:gap-0">
      <IdentityColumn />
      <main className="min-w-0 pt-[72px] pb-12 max-[961px]:pt-0 max-[961px]:pb-0">
        <section id="about" className={`${SECTION} max-[961px]:pt-9`}>
          <h2 className={HEADING}>{'About'}</h2>
          <About />
        </section>
        <section id="career" className={SECTION}>
          <h2 className={HEADING}>{'Career'}</h2>
          <CareerTimeline />
        </section>
        <section id="portfolio" className={SECTION}>
          <PortfolioList />
        </section>
        <footer className="text-faint text-[13.5px] max-[961px]:pb-8">
          {`${SITE.name} · ${SITE.location}`}
        </footer>
      </main>
    </div>
  );
}
