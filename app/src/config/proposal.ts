/**
 * Proposal content from ISD Webshop Proposal (v1.0) — summary, pricing, timeline, trust.
 */

export const PROPOSAL_SUMMARY = {
  problem: 'ISD has expanded with a new campus and aims to attract more families while keeping day-to-day operations smooth. You need a way to offer merch and school essentials without increasing admin workload.',
  solution:
    'The ISD Store: a modern webshop that combines ISD Merch (branded clothing & accessories), School Essentials (approved items students need for lessons and exams), and Supplier Fulfillment (partners handle printing, packing, shipping; ISD stays in control).',
  twoLanes: [
    {
      title: 'Lane 1 — ISD Merch',
      items: ['Hoodies, t-shirts, zip jackets', 'PE kit', 'Bottles, bags, caps', 'e.g. "New Campus Collection"'],
      fulfillment: 'Print-on-demand or bulk pre-orders; ship to home or campus pickup.',
    },
    {
      title: 'Lane 2 — School Essentials',
      items: ['Calculators', 'Geometry sets, rulers, stationery', 'Year-group starter packs', 'DP exam kit / MYP essentials pack'],
      fulfillment: 'Supplier ships to home or bulk to campus; ISD chooses per category.',
    },
  ],
  outcomes: [
    'Stronger school identity (especially for the new campus)',
    'Operational benefit: students reliably get required materials',
    'Revenue stream: merch + essentials margins',
    'Scalable system ISD can own long-term',
    'Low admin burden: run like a system, not a hobby',
  ],
};

export const PRICING = {
  oneTime: 14500,
  oneTimeFormatted: '€14.500',
  subtotal: 19300,
  subtotalFormatted: '€19.300',
  alumniDiscountPercent: 25,
  alumniDiscountAmount: 4825,
  monthlySupport: 45,
  monthlySupportFormatted: '€45',
  components: [
    { label: 'Discovery & Technical Design', amount: 3000 },
    { label: 'Storefront Development', amount: 4500 },
    { label: 'Backend & API Development', amount: 4000 },
    { label: 'Admin Dashboard', amount: 3000 },
    { label: 'Payment Integration', amount: 1000 },
    { label: 'Security & Hosting Setup', amount: 800 },
    { label: 'Testing, Launch & Handover', amount: 3000 },
  ],
  supportIncludes: [
    'Infrastructure and uptime monitoring',
    'Security patches and dependency updates',
    'Bug fixes and minor improvements',
    'Technical support for ISD administrators',
    'Periodic health checks of payment and supplier integrations',
  ],
};

export const TIMELINE = {
  phase1: {
    title: 'Phase 1 — Launch Store',
    items: [
      'Storefront + ISD branding',
      'Product structure (merch + essentials)',
      'Payment integration',
      'Supplier order routing (MVP)',
      'Admin panel + training',
      'Reporting exports for finance',
      'Policies pages (returns, shipping, pickup)',
      'Launch support',
    ],
  },
  phase2: {
    title: 'Phase 2 — Scale & Automation',
    items: [
      'Advanced supplier integrations (API where possible)',
      'Year-group packs & seasonal drops',
      'Improved finance automation + reconciliation exports',
      'Optional multilingual UX (EN/NL)',
    ],
  },
  nextSteps: [
    '30–45 min kickoff: confirm fulfillment model, launch categories, supplier shortlist, domain & branding',
    'Discovery Sprint: final scope + fixed timeline + final price',
  ],
  cta: { label: 'Schedule kickoff', href: 'mailto:cdrefke@ie-global.net?subject=Schedule%20Kick%20Off%20Meeting...' },
};

export const PROPOSALS_LIST = [
  { id: 'isd-store', title: 'ISD Store', description: 'Merch + School Essentials + Supplier Integrations', active: true },
  { id: 'coming-soon-1', title: 'Coming soon', description: 'Next proposal', active: false },
];

export const WHY_IE_GLOBAL = {
  title: 'Why custom / why IE Global',
  bullets: [
    'ISD-owned database and infrastructure — full control, no lock-in',
    'Privacy-by-design, GDPR-compliant architecture',
    'Built for school-specific logic: approved items, year packs, supplier routing',
    'Clarity, system thinking, and decision confidence — not just a vendor',
  ],
  compliance: [
    'GDPR-Compliant & EU Hosted',
    'ISD Data Ownership (No Lock-in)',
    'Official Infrastructure',
  ],
};
