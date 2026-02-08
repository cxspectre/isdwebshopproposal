import {
  IconCart,
  IconCheck,
  IconPayment,
  IconStatus,
  IconServer,
  IconCard,
  IconPackage,
  IconChart,
  IconKey,
  IconCheckSmall,
  IconLock,
  IconServerRack,
} from './Icons';
import type { BoxTooltip } from '../config/diagramTooltips';

type NarrativeId = 'narrative1' | 'narrative2' | 'narrative3' | null;

interface ArchitectureDiagramProps {
  highlightNarrative?: NarrativeId;
  tooltipMap?: Record<string, BoxTooltip>;
  onBoxClick?: (boxId: string) => void;
}

export function ArchitectureDiagram({
  highlightNarrative = null,
  tooltipMap = {},
  onBoxClick,
}: ArchitectureDiagramProps) {
  const narrativeClass = highlightNarrative ? `arch--narrative-${highlightNarrative.replace('narrative', '')}` : '';
  const getTitle = (id: string) => tooltipMap[id]?.oneLiner ?? '';

  return (
    <article className={`arch ${narrativeClass}`} aria-label="ISD Store Platform — End-to-End Operational Flow & Governance Model">
      <header className="arch__header">
        <div className="arch__header-left">
          <h2 className="arch__title">
            <span className="arch__title-main">ISD Store Platform</span>
            <span className="arch__title-sub">End-to-End Operational Flow & Governance Model</span>
          </h2>
        </div>
        <div className="arch__header-right">
          <span className="arch__badge">System Architecture</span>
          <span className="arch__version">Executive Overview v2.0</span>
        </div>
      </header>

      {/* Layer 1: Users / Entry — narrative 1 (order flow) */}
      <section className="arch__layer" data-narrative="1">
        <div className="arch__layer-label">Users / Entry (ISD Community)</div>
        <div className="arch__layer-entry">Entry points: Web · Email · Open Day</div>
        <div className={`arch__flow arch__flow--users ${onBoxClick ? 'arch__flow--interactive' : ''}`} data-box-id="users-entry" title={getTitle('users-entry')} onClick={() => onBoxClick?.('users-entry')} role={onBoxClick ? 'button' : undefined} tabIndex={onBoxClick ? 0 : undefined}>
          <div className="arch__box arch__box--flow">
            <IconCart />
            <span className="arch__box-title">Browse Store</span>
            <span className="arch__box-detail">Select Products</span>
          </div>
          <div className="arch__arrow" aria-hidden />
          <div className="arch__box arch__box--flow">
            <IconCheck />
            <span className="arch__box-title">Place Order</span>
            <span className="arch__box-detail">Confirm Cart</span>
          </div>
          <div className="arch__arrow" aria-hidden />
          <div className="arch__box arch__box--flow">
            <IconPayment />
            <span className="arch__box-title">Make Payment</span>
            <span className="arch__box-detail">Checkout</span>
          </div>
          <div className="arch__arrow" aria-hidden />
          <div className="arch__box arch__box--status">
            <IconStatus />
            <span>View Status</span>
          </div>
        </div>
      </section>

      {/* Layer 2: ISD Store Platform */}
      <section className="arch__layer">
        <div className="arch__layer-label">ISD Store Platform (Core System & Orchestration)</div>
        <div className="arch__flow arch__flow--platform">
          <div className="arch__box arch__box--input arch__box--interactive" data-narrative="3" data-box-id="controlled-input" title={getTitle('controlled-input')} onClick={(e) => { e.stopPropagation(); onBoxClick?.('controlled-input'); }} role={onBoxClick ? 'button' : undefined} tabIndex={onBoxClick ? 0 : undefined}>
            <div className="arch__box-label-small">Controlled Input</div>
            <ul className="arch__list">
              <li>ISD Merch</li>
              <li>School Essentials</li>
            </ul>
          </div>
          <div className="arch__arrow arch__arrow--vertical" aria-hidden />
          <div className="arch__box arch__box--core arch__box--interactive" data-narrative="1 2" data-box-id="order-processing" title={getTitle('order-processing')} onClick={(e) => { e.stopPropagation(); onBoxClick?.('order-processing'); }} role={onBoxClick ? 'button' : undefined} tabIndex={onBoxClick ? 0 : undefined}>
            <IconServer />
            <span className="arch__box-title">Order Processing & Automation</span>
            <span className="arch__box-detail">Auto-Routing · Inventory Sync · Data Logic</span>
          </div>
          <div className="arch__arrow" aria-hidden />
          <div className="arch__box arch__box--payment arch__box--interactive" data-narrative="2" data-box-id="payment-providers" title={getTitle('payment-providers')} onClick={(e) => { e.stopPropagation(); onBoxClick?.('payment-providers'); }} role={onBoxClick ? 'button' : undefined} tabIndex={onBoxClick ? 0 : undefined}>
            <IconCard />
            <span className="arch__box-title">Payment Providers</span>
            <span className="arch__box-detail">Stripe / Adyen / Mollie</span>
          </div>
        </div>
      </section>

      {/* Layer 3: Supplier Fulfillment — narratives 1, 2, 3 */}
      <section className="arch__layer" data-narrative="1 2 3">
        <div className="arch__connector-from-platform" aria-hidden />
        <div className="arch__layer-label">Supplier Fulfillment (Execution Layer)</div>
        <div className="arch__flow arch__flow--suppliers">
          <div className="arch__supplier-col">
            <div className="arch__box arch__box--supplier arch__box--interactive" data-box-id="merch-supplier" title={getTitle('merch-supplier')} onClick={(e) => { e.stopPropagation(); onBoxClick?.('merch-supplier'); }} role={onBoxClick ? 'button' : undefined} tabIndex={onBoxClick ? 0 : undefined}>
              <span className="arch__supplier-type">Merch Supplier</span>
              <div className="arch__box arch__box--pack">
                <IconPackage />
                <span>Print & Pack</span>
              </div>
              <span className="arch__delivery">Ship to Home</span>
            </div>
          </div>
          <div className="arch__supplier-col">
            <div className="arch__box arch__box--supplier arch__box--interactive" data-box-id="essentials-supplier" title={getTitle('essentials-supplier')} onClick={(e) => { e.stopPropagation(); onBoxClick?.('essentials-supplier'); }} role={onBoxClick ? 'button' : undefined} tabIndex={onBoxClick ? 0 : undefined}>
              <span className="arch__supplier-type">Essentials Supplier</span>
              <div className="arch__box arch__box--pack">
                <IconPackage />
                <span>Pick & Pack</span>
              </div>
              <span className="arch__delivery">Campus Delivery</span>
            </div>
          </div>
        </div>
        <div className="arch__connector-down" aria-hidden />
      </section>

      {/* Layer 4: Admin Oversight — narrative 3 */}
      <section className="arch__layer arch__layer--admin" data-narrative="3">
        <div className="arch__layer-label">Admin Oversight (Governance)</div>
        <div className="arch__flow arch__flow--admin">
          <div className="arch__box arch__box--admin arch__box--interactive" data-box-id="product-approvals" title={getTitle('product-approvals')} onClick={(e) => { e.stopPropagation(); onBoxClick?.('product-approvals'); }} role={onBoxClick ? 'button' : undefined} tabIndex={onBoxClick ? 0 : undefined}>
            <IconCheck />
            <span className="arch__box-title">Product Approvals</span>
            <span className="arch__box-connector-label">Catalog Control</span>
          </div>
          <div className="arch__box arch__box--admin arch__box--interactive" data-box-id="sales-reports" title={getTitle('sales-reports')} onClick={(e) => { e.stopPropagation(); onBoxClick?.('sales-reports'); }} role={onBoxClick ? 'button' : undefined} tabIndex={onBoxClick ? 0 : undefined}>
            <IconChart />
            <span className="arch__box-title">Sales & Data Reports</span>
            <span className="arch__box-connector-label">Full Visibility</span>
          </div>
          <div className="arch__box arch__box--admin arch__box--interactive" data-box-id="role-access" title={getTitle('role-access')} onClick={(e) => { e.stopPropagation(); onBoxClick?.('role-access'); }} role={onBoxClick ? 'button' : undefined} tabIndex={onBoxClick ? 0 : undefined}>
            <IconKey />
            <span className="arch__box-title">Role Access</span>
          </div>
        </div>
      </section>

      {/* Footer strip */}
      <footer className="arch__footer">
        <div className="arch__footer-left">
          <span className="arch__footer-item">
            <IconCheckSmall />
            GDPR-Compliant & EU Hosted
          </span>
          <span className="arch__footer-item">
            <IconLock />
            ISD Data Ownership (No Lock-in)
          </span>
          <span className="arch__footer-item">
            <IconServerRack />
            Official Infrastructure
          </span>
        </div>
        <div className="arch__footer-right">
          <span className="arch__footer-tagline">Minimal Workload · Professional Execution · Total Control</span>
        </div>
      </footer>
    </article>
  );
}
