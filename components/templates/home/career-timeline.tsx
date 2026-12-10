import { timelineEvents } from '@/lib/career';
import CareerTimelineView from './career-timeline-view';

/**
 * The centre-spine career timeline (#career). A server component: it computes both lists here, so
 * the career and project data stay out of the browser bundle; the view holds the toggle.
 */
export default function CareerTimeline() {
  return (
    <CareerTimelineView
      lists={{
        compact: timelineEvents('compact'),
        full: timelineEvents('full'),
      }}
    />
  );
}
