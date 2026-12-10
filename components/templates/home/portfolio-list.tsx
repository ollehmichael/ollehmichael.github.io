import PortfolioFilter from '@/components/templates/home/portfolio-filter';
import { kindCounts, portfolioRows, usedKeywords } from '@/lib/portfolio';

/** The portfolio section's content: reads the data and hands it to the client filter. */
export default function PortfolioList() {
  return (
    <PortfolioFilter
      rows={portfolioRows()}
      keywords={usedKeywords()}
      counts={kindCounts()}
    />
  );
}
