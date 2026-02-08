import { useState } from 'react';
import { TIMELINE } from '../config/proposal';

const HERO_LEAD = 'A clear path from launch to handover. Three phases, each with defined deliverables and outcomes.';
const TRACK_LABEL = 'Project phases';

const LINE_DURATION = 0.8;
const LINE_DELAY = 0.2;
const CARD_STAGGER = 0.15;
const ITEM_STAGGER = 0.04;

interface PhaseDef {
  id: string;
  step: string;
  title: string;
  items: string[];
  accent: 'blue' | 'cyan';
  cta?: { label: string; href: string };
}

const PHASES: PhaseDef[] = [
  {
    id: 'phase1',
    step: '01',
    title: TIMELINE.phase1.title,
    items: TIMELINE.phase1.items,
    accent: 'blue',
  },
  {
    id: 'phase2',
    step: '02',
    title: TIMELINE.phase2.title,
    items: TIMELINE.phase2.items,
    accent: 'blue',
  },
  {
    id: 'next',
    step: '03',
    title: 'Next steps',
    items: TIMELINE.nextSteps,
    accent: 'cyan',
    cta: TIMELINE.cta,
  },
];

export function TimelineView() {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <div className="content-view content-view--timeline timeline-view timeline-view--horizontal">
      <header className="timeline-view__hero">
        <div className="timeline-view__hero-bg" aria-hidden />
        <div className="timeline-view__hero-inner">
          <h2 className="timeline-view__hero-title">Timeline & next steps</h2>
          <p className="timeline-view__hero-lead">{HERO_LEAD}</p>
          <div className="timeline-view__hero-actions">
            <button
              type="button"
              className="timeline-view__replay"
              onClick={() => setReplayKey((k) => k + 1)}
            >
              Replay timeline
            </button>
          </div>
        </div>
      </header>

      <div className="timeline-view__track" key={replayKey}>
        <p className="timeline-view__track-label">{TRACK_LABEL}</p>
        <div className="timeline-view__rail">
          <div
            className="timeline-view__line timeline-view__line--horizontal"
            style={{
              animation: `timeline-line-draw-h ${LINE_DURATION}s cubic-bezier(0.22, 1, 0.36, 1) ${LINE_DELAY}s both`,
            }}
            aria-hidden
          />
          {PHASES.map((_, i) => (
            <span
              key={i}
              className="timeline-view__node timeline-view__node--track"
              style={{
                animation: `timeline-node-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${LINE_DELAY + LINE_DURATION + i * 0.1}s both`,
              }}
              aria-hidden
            />
          ))}
        </div>

        {/* Phase cards */}
        <div className="timeline-view__cards">
          {PHASES.map((phase, phaseIndex) => {
            const cardDelay = LINE_DELAY + LINE_DURATION + 0.3 + phaseIndex * CARD_STAGGER;
            return (
              <div
                key={phase.id}
                className={`timeline-view__card timeline-view__card--${phase.accent}`}
                style={{
                  animation: `timeline-card-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${cardDelay}s both`,
                }}
              >
                <div className="timeline-view__card-header">
                  <span className="timeline-view__card-step">{phase.step}</span>
                  <h3 className="timeline-view__card-title">{phase.title}</h3>
                </div>
                <ul className="timeline-view__card-list">
                  {phase.items.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="timeline-view__card-item"
                      style={{
                        animation: `timeline-item-in 0.4s ease ${cardDelay + 0.2 + itemIndex * ITEM_STAGGER}s both`,
                      }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                {phase.cta && (
                  <a
                    href={phase.cta.href}
                    className="timeline-view__cta"
                    style={{
                      animation: `timeline-item-in 0.4s ease ${cardDelay + 0.2 + phase.items.length * ITEM_STAGGER}s both`,
                    }}
                  >
                    {phase.cta.label}
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
