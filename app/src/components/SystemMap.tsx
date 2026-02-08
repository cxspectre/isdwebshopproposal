import type { EntityId } from '../config/narratives';

const ENTITY_LABELS: Record<EntityId, string> = {
  parentsStudents: 'Parents & students',
  isdStore: 'ISD Store Platform',
  paymentProviders: 'Payment providers',
  suppliers: 'Suppliers',
  isdAdmin: 'ISD admin oversight',
};

interface SystemMapProps {
  mode: 'baseline' | 'focus';
  visibleEntityIds: EntityId[];
  entityOrder?: EntityId[];
}

const W = 640;
const H = 380;
const NODE_W = 120;
const NODE_H = 56;

const BASELINE_POSITIONS: Record<EntityId, { cx: number; cy: number }> = {
  parentsStudents: { cx: 140, cy: 100 },
  isdStore: { cx: W / 2, cy: H / 2 },
  paymentProviders: { cx: W - 140, cy: 100 },
  suppliers: { cx: W - 160, cy: H - 100 },
  isdAdmin: { cx: 160, cy: H - 100 },
};

const CONNECTORS: Array<[EntityId, EntityId]> = [
  ['parentsStudents', 'isdStore'],
  ['isdStore', 'paymentProviders'],
  ['isdStore', 'suppliers'],
  ['isdAdmin', 'isdStore'],
];

const FOCUS_GAP = 20;
const FOCUS_NODE_W = 130;
const FOCUS_NODE_H = 52;
const FOCUS_Y = 100;

function getConnectorPath(from: EntityId, to: EntityId): string {
  const a = BASELINE_POSITIONS[from];
  const b = BASELINE_POSITIONS[to];
  const midX = (a.cx + b.cx) / 2;
  return `M ${a.cx} ${a.cy} C ${midX} ${a.cy}, ${midX} ${b.cy}, ${b.cx} ${b.cy}`;
}

export function SystemMap({
  mode,
  visibleEntityIds,
  entityOrder = [],
}: SystemMapProps) {
  const order =
    mode === 'focus' && entityOrder.length > 0
      ? entityOrder
      : (['parentsStudents', 'isdStore', 'paymentProviders', 'suppliers', 'isdAdmin'] as EntityId[]);
  const visibleSet = new Set(visibleEntityIds);

  if (mode === 'focus') {
    const ordered = order.filter((id) => visibleSet.has(id));
    const totalW = ordered.length * FOCUS_NODE_W + (ordered.length - 1) * FOCUS_GAP;
    const startX = (W - totalW) / 2 + FOCUS_NODE_W / 2;

    return (
      <svg
        viewBox={`0 0 ${W} 200`}
        className="system-map system-map--focus"
        aria-hidden
      >
        <defs>
          <linearGradient id="focus-line" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
            <stop offset="0%" stopColor="#0050ff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {/* Flow line behind nodes */}
        {ordered.length > 1 && (
          <line
            x1={startX - FOCUS_NODE_W / 2 - FOCUS_GAP / 2}
            y1={FOCUS_Y + FOCUS_NODE_H / 2}
            x2={startX + (ordered.length - 1) * (FOCUS_NODE_W + FOCUS_GAP) + FOCUS_NODE_W / 2 + FOCUS_GAP / 2}
            y2={FOCUS_Y + FOCUS_NODE_H / 2}
            stroke="url(#focus-line)"
            strokeWidth={3}
            strokeLinecap="round"
          />
        )}
        {ordered.map((id, i) => {
          const x = startX + i * (FOCUS_NODE_W + FOCUS_GAP) - FOCUS_NODE_W / 2;
          return (
            <g key={id} className="system-map__node-wrap">
              <rect
                x={x}
                y={FOCUS_Y}
                width={FOCUS_NODE_W}
                height={FOCUS_NODE_H}
                rx={12}
                className="system-map__node system-map__node--focus"
              />
              <text
                x={x + FOCUS_NODE_W / 2}
                y={FOCUS_Y + FOCUS_NODE_H / 2 + 5}
                textAnchor="middle"
                className="system-map__label system-map__label--focus"
              >
                {ENTITY_LABELS[id]}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="system-map system-map--baseline" aria-hidden>
      <defs>
        <filter id="node-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodOpacity="0.06" />
        </filter>
        <linearGradient id="connector" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
          <stop offset="0%" stopColor="#0050ff" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      {/* Connectors */}
      {CONNECTORS.filter(
        ([a, b]) => visibleSet.has(a) && visibleSet.has(b)
      ).map(([from, to]) => (
        <path
          key={`${from}-${to}`}
          d={getConnectorPath(from, to)}
          fill="none"
          stroke="url(#connector)"
          strokeWidth={2}
          strokeLinecap="round"
          className="system-map__connector"
        />
      ))}
      {visibleEntityIds.map((id) => {
        const { cx, cy } = BASELINE_POSITIONS[id];
        const isCenter = id === 'isdStore';
        return (
          <g key={id} className="system-map__node-wrap" style={{ filter: 'url(#node-shadow)' }}>
            <rect
              x={cx - NODE_W / 2}
              y={cy - NODE_H / 2}
              width={NODE_W}
              height={NODE_H}
              rx={12}
              className={`system-map__node system-map__node--baseline ${isCenter ? 'system-map__node--center' : ''}`}
            />
            <text
              x={cx}
              y={cy + 5}
              textAnchor="middle"
              className="system-map__label system-map__label--baseline"
            >
              {ENTITY_LABELS[id]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
