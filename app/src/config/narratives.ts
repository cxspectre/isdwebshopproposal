/**
 * Narrative Focus Mode config — three narratives only.
 * Copy and entity visibility per narrative (plan-aligned).
 */

export const ENTITY_IDS = [
  'parentsStudents',
  'isdStore',
  'paymentProviders',
  'suppliers',
  'isdAdmin',
] as const;

export type EntityId = (typeof ENTITY_IDS)[number];

export interface NarrativeConfig {
  id: 'narrative1' | 'narrative2' | 'narrative3';
  title: string;
  purpose: string;
  steps: string[];
  message: string;
  /** Entities shown in Focus Mode (others disappear) */
  relevantEntityIds: EntityId[];
}

export const NARRATIVES: NarrativeConfig[] = [
  {
    id: 'narrative1',
    title: 'How an order works',
    purpose: 'Remove operational fear',
    steps: [
      'Order placed',
      'System processes',
      'Supplier fulfils',
      'Delivery completed',
    ],
    message: 'One action in. Everything else automated.',
    relevantEntityIds: ['parentsStudents', 'isdStore', 'suppliers'],
  },
  {
    id: 'narrative2',
    title: 'What the platform actually does',
    purpose: 'Justify custom build',
    steps: [
      'Payment confirmation',
      'Routing logic',
      'Status synchronisation',
      'Data ownership',
    ],
    message: "This is the brain. This is why it's custom.",
    relevantEntityIds: ['isdStore', 'paymentProviders', 'suppliers'],
  },
  {
    id: 'narrative3',
    title: 'What ISD controls',
    purpose: 'Authority without workload',
    steps: [
      'Product approval',
      'Supplier approval',
      'Reporting',
      'Governance',
    ],
    message: 'Full control. No execution.',
    relevantEntityIds: ['isdAdmin', 'isdStore', 'suppliers'],
  },
];

export const ANCHOR_LINE = 'Here is the part that matters right now.';

export const BASELINE_QUESTION = 'What exists in this system?';

export const ONE_SENTENCE_SUMMARY =
  'IE Global designs and builds school-owned digital systems and introduces them through interactive system narratives so stakeholders understand, trust, and decide—before they read the proposal.';

/** 60-second tour: persuasive storyboard — stakes → vision → how it works → what you get → why us → let's work together */
export type TourNarrativeId = 'narrative1' | 'narrative2' | 'narrative3' | null;

export type TypingPhase =
  | { type: 'type'; text: string }
  | { type: 'pause'; ms: number }
  | { type: 'delete'; count: number };

export interface TourStepConfig {
  durationMs: number;
  title: string;
  steps: string[];
  message: string;
  narrativeId: TourNarrativeId;
  isOutro?: boolean;
  /** Optional type-pause-delete-retype headline (e.g. pricing gotcha). If set, title is ignored for display. */
  headlinePhases?: TypingPhase[];
  /** Total ms the headline takes (typing + read pause + any delete/retype). Used to time bullets/message. */
  headlineDurationMs?: number;
}

/** Timing: one thing at a time, time to read. */
export const TOUR_TIMING = {
  headlineTypeSpeed: 55,
  headlineDelay: 200,
  headlineReadPauseMs: 1800,
  bulletAnimMs: 550,
  bulletReadPauseMs: 950,
  messageDelayAfterLastBulletMs: 1200,
} as const;

/** Compute headline duration for a step (used when headlineDurationMs not set). */
export function getHeadlineDurationMs(step: TourStepConfig): number {
  if (step.headlineDurationMs != null) return step.headlineDurationMs;
  if (step.headlinePhases) return step.headlineDurationMs ?? 0;
  return TOUR_TIMING.headlineDelay + step.title.length * TOUR_TIMING.headlineTypeSpeed + TOUR_TIMING.headlineReadPauseMs;
}

export const TOUR_STORY: TourStepConfig[] = [
  {
    durationMs: 11000,
    title: 'This is the moment',
    steps: [
      'ISD is growing. New campus. Families expect more.',
      'You want one place for merch and school essentials — without the admin headache.',
      'The ISD Store is that place.',
    ],
    message: 'Let’s show you why it works.',
    narrativeId: null,
  },
  {
    durationMs: 12500,
    title: 'One store. Two lanes. You stay in control.',
    steps: [
      'Merch that builds identity — hoodies, PE kit, New Campus Collection.',
      'Essentials that just work — calculators, year packs, exam kit.',
      'Suppliers fulfil. You approve. Revenue and clarity, not extra workload.',
    ],
    message: 'You get the upside. Not the side business.',
    narrativeId: null,
  },
  {
    durationMs: 11000,
    title: 'How it actually works',
    steps: [
      'Order placed → system processes → supplier fulfils → delivery done.',
      'Payment, routing, sync — the brain is yours.',
      'One action in. Everything else automated.',
    ],
    message: "This is why it's custom. And why it scales.",
    narrativeId: 'narrative1',
  },
  {
    durationMs: 11000,
    title: 'What you keep',
    steps: [
      'You approve products and suppliers. You get reporting and governance.',
      'Stronger school identity. Reliable materials for students. A system you own.',
      'Run it like a system — not a hobby.',
    ],
    message: 'Full control. No execution.',
    narrativeId: 'narrative3',
  },
  {
    durationMs: 14500,
    title: 'Why work with us',
    steps: [
      'School-owned. EU-hosted. No lock-in. Built for your rules.',
      'We bring clarity and system thinking — so you decide from understanding, not from a PDF.',
      'Transparent pricing. Clear phases. Next step: a short kickoff, then we fix scope and go.',
    ],
    message: 'So you can say yes with confidence.',
    narrativeId: null,
    headlinePhases: [
      { type: 'type', text: 'One-time: €19.300.' },
      { type: 'pause', ms: 2200 },
      { type: 'delete', count: 9 },
      { type: 'type', text: '€14.500 — 25% alumni discount.' },
      { type: 'pause', ms: 1200 },
    ],
    headlineDurationMs: 6500,
  },
  {
    durationMs: 0,
    title: 'Let’s work together',
    steps: [
      'Schedule a 30–45 min kickoff. We align on fulfilment, categories, and branding.',
      'Then a Discovery Sprint: final scope, fixed timeline, final price.',
      'Then we build.',
    ],
    message: 'Ready when you are.',
    narrativeId: null,
    isOutro: true,
  },
];

export const TOUR_TOTAL_MS = TOUR_STORY.reduce((sum, s) => sum + s.durationMs, 0);
