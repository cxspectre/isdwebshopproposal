import { PROPOSAL_SUMMARY } from '../config/proposal';

const SUMMARY_LEAD = 'Here’s the situation, the solution, and what you get.';

const ICON_SITUATION = (
  <svg className="summary-view__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </svg>
);

const ICON_SOLUTION = (
  <svg className="summary-view__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <path d="M22 4L12 14.01l-3-3" />
  </svg>
);

const ICON_LANES = (
  <svg className="summary-view__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="3" y="3" width="7" height="18" rx="1" />
    <rect x="14" y="3" width="7" height="18" rx="1" />
  </svg>
);

const ICON_OUTCOMES = (
  <svg className="summary-view__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export function SummaryView() {
  return (
    <div className="content-view content-view--summary summary-view">
      <header className="summary-view__hero">
        <div className="summary-view__hero-bg" aria-hidden />
        <div className="summary-view__hero-inner">
          <h2 className="summary-view__hero-title">Proposal summary</h2>
          <p className="summary-view__hero-lead">{SUMMARY_LEAD}</p>
        </div>
      </header>

      <section className="summary-view__section">
        <div className="summary-view__section-header">
          <span className="summary-view__icon-wrap">{ICON_SITUATION}</span>
          <h3 className="summary-view__heading">The situation</h3>
        </div>
        <p className="summary-view__p">{PROPOSAL_SUMMARY.problem}</p>
      </section>

      <section className="summary-view__section">
        <div className="summary-view__section-header">
          <span className="summary-view__icon-wrap">{ICON_SOLUTION}</span>
          <h3 className="summary-view__heading">The solution</h3>
        </div>
        <p className="summary-view__p">{PROPOSAL_SUMMARY.solution}</p>
      </section>

      <section className="summary-view__section">
        <div className="summary-view__section-header">
          <span className="summary-view__icon-wrap">{ICON_LANES}</span>
          <h3 className="summary-view__heading">One store, two lanes</h3>
        </div>
        <div className="summary-view__lanes">
          {PROPOSAL_SUMMARY.twoLanes.map((lane, idx) => (
            <div key={lane.title} className="summary-view__lane">
              <span className="summary-view__lane-badge">Lane {idx + 1}</span>
              <h4 className="summary-view__lane-title">{lane.title}</h4>
              <ul className="summary-view__list">
                {lane.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <p className="summary-view__detail">Fulfillment: {lane.fulfillment}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="summary-view__section">
        <div className="summary-view__section-header">
          <span className="summary-view__icon-wrap">{ICON_OUTCOMES}</span>
          <h3 className="summary-view__heading">Key outcomes</h3>
        </div>
        <ul className="summary-view__outcomes">
          {PROPOSAL_SUMMARY.outcomes.map((outcome, i) => (
            <li key={i}>{outcome}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
