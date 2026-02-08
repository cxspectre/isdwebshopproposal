import { PRICING } from '../config/proposal';

const PRICING_LEAD = 'One-time investment and ongoing support — transparent and predictable.';

const ICON_PRICE = (
  <svg className="pricing-view__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const ICON_ALUMNI = (
  <svg className="pricing-view__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M20 12v10H4V12" />
    <path d="M2 7h20v5H2z" />
    <path d="M12 22V7" />
    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
    <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
  </svg>
);

const ICON_BREAKDOWN = (
  <svg className="pricing-view__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <line x1="8" y1="6" x2="21" y2="6" />
    <line x1="8" y1="12" x2="21" y2="12" />
    <line x1="8" y1="18" x2="21" y2="18" />
    <line x1="3" y1="6" x2="3.01" y2="6" />
    <line x1="3" y1="12" x2="3.01" y2="12" />
    <line x1="3" y1="18" x2="3.01" y2="18" />
  </svg>
);

const ICON_SUPPORT = (
  <svg className="pricing-view__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

export function PricingView() {
  return (
    <div className="content-view content-view--pricing pricing-view">
      <header className="pricing-view__hero">
        <div className="pricing-view__hero-bg" aria-hidden />
        <div className="pricing-view__hero-inner">
          <h2 className="pricing-view__hero-title">Pricing</h2>
          <p className="pricing-view__hero-lead">{PRICING_LEAD}</p>
        </div>
      </header>

      <section className="pricing-view__section">
        <div className="pricing-view__section-header">
          <span className="pricing-view__icon-wrap">{ICON_PRICE}</span>
          <h3 className="pricing-view__heading">Investment</h3>
        </div>
        <div className="pricing-view__amounts">
          <div className="pricing-view__amount-block">
            <span className="pricing-view__amount">{PRICING.oneTimeFormatted}</span>
            <span className="pricing-view__amount-label">One-time</span>
          </div>
          <div className="pricing-view__amount-block">
            <span className="pricing-view__amount">{PRICING.monthlySupportFormatted}</span>
            <span className="pricing-view__amount-label">per month (support & maintenance)</span>
          </div>
        </div>
      </section>

      <section className="pricing-view__section pricing-view__section--highlight">
        <div className="pricing-view__section-header">
          <span className="pricing-view__icon-wrap">{ICON_ALUMNI}</span>
          <h3 className="pricing-view__heading">Alumni discount</h3>
        </div>
        <p className="pricing-view__alumni-text">
          Subtotal {PRICING.subtotalFormatted} · {PRICING.alumniDiscountPercent}% alumni discount applied → <strong>{PRICING.oneTimeFormatted}</strong> one-time.
        </p>
      </section>

      <section className="pricing-view__section">
        <div className="pricing-view__section-header">
          <span className="pricing-view__icon-wrap">{ICON_BREAKDOWN}</span>
          <h3 className="pricing-view__heading">What&apos;s included (one-time)</h3>
        </div>
        <ul className="pricing-view__components">
          {PRICING.components.map((c) => (
            <li key={c.label}>
              <span className="pricing-view__component-label">{c.label}</span>
              <span className="pricing-view__component-amount">€{c.amount.toLocaleString('nl-NL')}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="pricing-view__section">
        <div className="pricing-view__section-header">
          <span className="pricing-view__icon-wrap">{ICON_SUPPORT}</span>
          <h3 className="pricing-view__heading">Support includes</h3>
        </div>
        <ul className="pricing-view__support-list">
          {PRICING.supportIncludes.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
