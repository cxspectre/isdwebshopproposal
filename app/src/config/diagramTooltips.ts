/**
 * One-line tooltips and optional detail bullets for diagram boxes (from proposal).
 */

export interface BoxTooltip {
  oneLiner: string;
  bullets?: string[];
}

export const DIAGRAM_TOOLTIPS: Record<string, BoxTooltip> = {
  'users-entry': {
    oneLiner: 'Parents and students browse, order, pay, and track status via Web, email, or open day.',
    bullets: ['Browse store and select products', 'Place order and confirm cart', 'Checkout via iDEAL or card', 'View order status'],
  },
  'controlled-input': {
    oneLiner: 'ISD Merch and School Essentials — catalog and product approval controlled by ISD.',
    bullets: ['ISD Merch: branded clothing, PE kit, New Campus Collection', 'School Essentials: calculators, stationery, year packs', 'Visibility controls: Primary, Secondary, whole school'],
  },
  'order-processing': {
    oneLiner: 'Auto-routing, inventory sync, and data logic — the brain of the platform.',
    bullets: ['Order routing per category, campus, or campaign', 'API, supplier portal, or email-based routing (MVP)', 'Status flow: received → processing → shipped / ready for pickup'],
  },
  'payment-providers': {
    oneLiner: 'Stripe, Adyen, or Mollie — iDEAL and card; VAT-ready receipts; no card data stored by ISD.',
    bullets: ['Certified PSP integration', 'Refunds via admin dashboard', 'Optional pay-by-invoice for internal purchases'],
  },
  'merch-supplier': {
    oneLiner: 'Print & pack, ship to home — merch fulfillment offloaded to partner.',
    bullets: ['Print-on-demand or bulk pre-orders', 'Ship to home or campus pickup', 'Returns handled by supplier'],
  },
  'essentials-supplier': {
    oneLiner: 'Pick & pack, campus delivery — essentials fulfillment offloaded to partner.',
    bullets: ['Bulk to campus or ship to home', 'ISD chooses per category', 'Returns per ISD-defined policy'],
  },
  'product-approvals': {
    oneLiner: 'Catalog control — ISD approves products and categories.',
    bullets: ['Product and variant management', 'Approvals for supplier-provided items', 'Year-group packs and bundles'],
  },
  'sales-reports': {
    oneLiner: 'Full visibility — sales by category, campus, period; adoption trends; campaign tracking.',
    bullets: ['Exportable sales and finance reports (CSV)', 'Demand signals for planning', 'All actions logged for traceability'],
  },
  'role-access': {
    oneLiner: 'Admin, Finance, Fulfillment, Communications — role-based access.',
    bullets: ['Dedicated admin dashboard', 'Low operational overhead', 'Trained ISD staff'],
  },
};
