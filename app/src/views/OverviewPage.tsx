import type { SidebarActionId } from '../components/Sidebar';

const OVERVIEW_HEADLINE = 'Welcome to the ISD Store proposal';
const OVERVIEW_INTRO =
  'We’re excited to share this proposal with you. It outlines a modern webshop for International School Delft: one place for merch and school essentials, with supplier fulfilment and full control for ISD.';
const OVERVIEW_CTA = 'Explore the sections below to see the solution, pricing, and timeline.';

const NAV_ITEMS: {
  id: SidebarActionId;
  title: string;
  teaser: string;
  icon: 'map' | 'doc' | 'price' | 'calendar';
}[] = [
  { id: 'system-map', title: 'System map', teaser: 'See how the system works at a glance — hover a story to focus the diagram.', icon: 'map' },
  { id: 'summary', title: 'Proposal summary', teaser: 'The situation, the solution, two lanes, and key outcomes.', icon: 'doc' },
  { id: 'pricing', title: 'Pricing', teaser: 'One-time investment and ongoing support.', icon: 'price' },
  { id: 'timeline', title: 'Timeline & next steps', teaser: 'Phases and how we get started.', icon: 'calendar' },
];

const ICONS: Record<string, React.ReactNode> = {
  map: (
    <svg className="overview-page__nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  ),
  doc: (
    <svg className="overview-page__nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
      <path d="M10 9H8" />
    </svg>
  ),
  price: (
    <svg className="overview-page__nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  calendar: (
    <svg className="overview-page__nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
};

interface OverviewPageProps {
  onNavigate: (id: SidebarActionId) => void;
  onStartTour?: () => void;
}

export function OverviewPage({ onNavigate, onStartTour }: OverviewPageProps) {
  return (
    <div className="overview-page overview-page--short">
      <header className="overview-page__hero">
        <div className="overview-page__hero-bg" aria-hidden />
        <div className="overview-page__hero-shape overview-page__hero-shape--1" aria-hidden />
        <div className="overview-page__hero-shape overview-page__hero-shape--2" aria-hidden />
        <div className="overview-page__hero-inner">
          <div className="overview-page__hero-logos">
            <img src="/logo-ie-global.png" alt="IE Global" className="overview-page__hero-logo overview-page__hero-logo--ie" />
          </div>
          <h1 className="overview-page__hero-title">{OVERVIEW_HEADLINE}</h1>
          <p className="overview-page__hero-lead">{OVERVIEW_INTRO}</p>
          <p className="overview-page__hero-cta">{OVERVIEW_CTA}</p>
        </div>
      </header>

      <section className="overview-page__explore">
        <h2 className="overview-page__explore-title">Explore the proposal</h2>
        {onStartTour && (
          <div className="overview-page__explore-watch">
            <button
              type="button"
              className="overview-page__watch-cta"
              onClick={onStartTour}
            >
              Watch the proposal in 60 seconds
            </button>
          </div>
        )}
        <nav className="overview-page__nav" aria-label="Go to section">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="overview-page__nav-card"
              onClick={() => onNavigate(item.id)}
            >
              <span className="overview-page__nav-icon-wrap">{ICONS[item.icon]}</span>
              <span className="overview-page__nav-text">
                <span className="overview-page__nav-title">{item.title}</span>
                <span className="overview-page__nav-teaser">{item.teaser}</span>
              </span>
              <span className="overview-page__nav-arrow" aria-hidden>→</span>
            </button>
          ))}
        </nav>
      </section>
    </div>
  );
}
