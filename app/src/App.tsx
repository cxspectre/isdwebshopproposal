import { useState, useEffect, useRef, useCallback } from 'react';
import { toPng } from 'html-to-image';
import { NARRATIVES, ANCHOR_LINE, TOUR_STORY, TOUR_TOTAL_MS, TOUR_TIMING, getHeadlineDurationMs } from './config/narratives';
import { TIMELINE } from './config/proposal';
import { DIAGRAM_TOOLTIPS } from './config/diagramTooltips';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { Sidebar } from './components/Sidebar';
import { TypingText } from './components/TypingText';
import { TypingReveal } from './components/TypingReveal';
import { TrailerFloatingShapes, TrailerSlideIcon } from './components/TrailerGraphics';
import type { SidebarActionId } from './components/Sidebar';
import { OverviewPage } from './views/OverviewPage';
import { SummaryView } from './views/SummaryView';
import { PricingView } from './views/PricingView';
import { TimelineView } from './views/TimelineView';
import './components/ArchitectureDiagram.css';
import './components/Sidebar.css';
import './views/views.css';
import './App.css';

type NarrativeId = 'narrative1' | 'narrative2' | 'narrative3' | null;

function getTourStepIndex(elapsed: number): number {
  let sum = 0;
  for (let i = 0; i < TOUR_STORY.length; i++) {
    sum += TOUR_STORY[i].durationMs;
    if (elapsed < sum) return i;
  }
  return TOUR_STORY.length - 1;
}

const VIEW_LABELS: Record<SidebarActionId, string> = {
  overview: 'Overview',
  'system-map': 'System map',
  summary: 'Proposal summary',
  pricing: 'Pricing',
  timeline: 'Timeline & next steps',
};

function App() {
  const [sidebarAction, setSidebarAction] = useState<SidebarActionId>('overview');
  const [hoveredNarrative, setHoveredNarrative] = useState<NarrativeId>(null);
  const [pinnedNarrative, setPinnedNarrative] = useState<NarrativeId>(null);
  const [tourActive, setTourActive] = useState(false);
  const [tourElapsed, setTourElapsed] = useState(0);
  const [presentationMode, setPresentationMode] = useState(false);
  const [boxDetailId, setBoxDetailId] = useState<string | null>(null);
  const tourIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const tourStartTimeRef = useRef<number>(0);
  const diagramRef = useRef<HTMLDivElement>(null);

  const activeNarrative = pinnedNarrative ?? hoveredNarrative;
  const tourStepIndex = tourActive ? getTourStepIndex(tourElapsed) : 0;
  const tourStepConfig = TOUR_STORY[tourStepIndex];
  const displayNarrative = tourActive
    ? (tourStepConfig?.narrativeId ?? null)
    : activeNarrative;
  /** During tour: show current story step content; otherwise show hover/pin narrative */
  const narrative = tourActive && tourStepConfig && !tourStepConfig.isOutro
    ? {
        title: tourStepConfig.title,
        steps: tourStepConfig.steps,
        message: tourStepConfig.message,
      }
    : displayNarrative
      ? NARRATIVES.find((n) => n.id === displayNarrative) ?? null
      : null;
  const isSystemMap = sidebarAction === 'system-map';
  const boxDetail = boxDetailId ? DIAGRAM_TOOLTIPS[boxDetailId] : null;

  useEffect(() => {
    if (!tourActive) return;
    tourStartTimeRef.current = Date.now();
    const tick = () => {
      const elapsed = Date.now() - tourStartTimeRef.current;
      const clamped = Math.min(elapsed, TOUR_TOTAL_MS);
      setTourElapsed(clamped);
      if (clamped >= TOUR_TOTAL_MS) {
        if (tourIntervalRef.current) clearInterval(tourIntervalRef.current);
        tourIntervalRef.current = null;
        /* Stay on final slide; user closes via "End presentation" or "Schedule kickoff" */
      }
    };
    tick();
    tourIntervalRef.current = setInterval(tick, 250);
    return () => {
      if (tourIntervalRef.current) clearInterval(tourIntervalRef.current);
    };
  }, [tourActive]);

  const startTour = () => {
    setSidebarAction('system-map');
    setTourElapsed(0);
    setTourActive(true);
    tourStartTimeRef.current = Date.now();
  };

  const stopTour = () => {
    setTourActive(false);
    if (tourIntervalRef.current) clearInterval(tourIntervalRef.current);
    tourIntervalRef.current = null;
  };

  const handleNarrativeEnter = (id: NarrativeId) => {
    if (!tourActive) setHoveredNarrative(id);
  };

  const handleNarrativeLeave = () => {
    setHoveredNarrative(null);
  };

  const handleNarrativeClick = (id: NarrativeId) => {
    if (!tourActive) setPinnedNarrative((prev) => (prev === id ? null : id));
  };

  const handleExportDiagram = useCallback(() => {
    const el = diagramRef.current;
    if (!el) return;
    toPng(el, { cacheBust: true, pixelRatio: 2 })
      .then((dataUrl) => {
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = 'isd-store-system-overview.png';
        a.click();
      })
      .catch(() => {});
  }, []);

  const tourProgress = Math.min(100, (tourElapsed / TOUR_TOTAL_MS) * 100);

  const diagramSlot = (
    <>
      <div className="app__diagram-area" ref={diagramRef}>
        <ArchitectureDiagram
          highlightNarrative={displayNarrative}
          tooltipMap={DIAGRAM_TOOLTIPS}
          onBoxClick={setBoxDetailId}
        />
      </div>
      <aside className="app__narrative-strip" aria-label="Focus on a story">
        <p className="app__narrative-strip-label">Hover a story</p>
        {NARRATIVES.map((n, i) => (
          <button
            key={n.id}
            type="button"
            className={`app__narrative-tile ${displayNarrative === n.id ? 'app__narrative-tile--active' : ''}`}
            onMouseEnter={() => handleNarrativeEnter(n.id)}
            onMouseLeave={handleNarrativeLeave}
            onClick={() => handleNarrativeClick(n.id)}
          >
            <span className="app__narrative-tile-num">{i + 1}</span>
            <span className="app__narrative-tile-title">{n.title}</span>
          </button>
        ))}
        {pinnedNarrative && !tourActive && (
          <button
            type="button"
            className="app__narrative-unpin"
            onClick={() => setPinnedNarrative(null)}
          >
            Show full map
          </button>
        )}
      </aside>
    </>
  );

  const renderMain = () => {
    if (sidebarAction === 'overview') return <OverviewPage onNavigate={setSidebarAction} onStartTour={startTour} />;
    if (sidebarAction === 'system-map') return diagramSlot;
    if (sidebarAction === 'summary') return <SummaryView />;
    if (sidebarAction === 'pricing') return <PricingView />;
    if (sidebarAction === 'timeline') return <TimelineView />;
    return null;
  };

  if (presentationMode) {
    return (
      <div className="app app--fullscreen app--presentation">
        <div className="app__presentation-bar">
          <button type="button" className="app__presentation-exit" onClick={() => setPresentationMode(false)}>
            Exit presentation
          </button>
          <button type="button" className="app__presentation-export" onClick={handleExportDiagram}>
            Export PNG
          </button>
        </div>
        <main className="app__main app__main--presentation">
          <div className="app__diagram-area" ref={diagramRef}>
            <ArchitectureDiagram
              highlightNarrative={displayNarrative}
              tooltipMap={DIAGRAM_TOOLTIPS}
              onBoxClick={setBoxDetailId}
            />
          </div>
          <aside className="app__narrative-strip" aria-label="Focus on a story">
            <p className="app__narrative-strip-label">Hover a story</p>
            {NARRATIVES.map((n, i) => (
              <button
                key={n.id}
                type="button"
                className={`app__narrative-tile ${displayNarrative === n.id ? 'app__narrative-tile--active' : ''}`}
                onMouseEnter={() => handleNarrativeEnter(n.id)}
                onMouseLeave={handleNarrativeLeave}
                onClick={() => handleNarrativeClick(n.id)}
              >
                <span className="app__narrative-tile-num">{i + 1}</span>
                <span className="app__narrative-tile-title">{n.title}</span>
              </button>
            ))}
          </aside>
        </main>
        {narrative && (
          <div className="app__floating-panel" role="complementary">
            <p className="app__floating-anchor">{ANCHOR_LINE}</p>
            <h3 className="app__floating-title">{narrative.title}</h3>
            <ol className="app__floating-steps">
              {narrative.steps.map((step, i) => (
                <li key={i} className="app__floating-step">{step}</li>
              ))}
            </ol>
            <p className="app__floating-message">{narrative.message}</p>
          </div>
        )}
        {boxDetail && (
          <div className="app__box-detail-panel">
            <button type="button" className="app__box-detail-close" onClick={() => setBoxDetailId(null)} aria-label="Close">×</button>
            <p className="app__box-detail-one">{boxDetail.oneLiner}</p>
            {boxDetail.bullets && (
              <ul className="app__box-detail-bullets">
                {boxDetail.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    );
  }

  /* Full-screen trailer: when tour is active, take over the viewport */
  if (tourActive) {
    return (
      <div className="app app--fullscreen app--trailer" role="presentation">
        <TrailerFloatingShapes />
        <div className="trailer">
          <div className="trailer__progress-wrap">
            <div className="trailer__progress" style={{ width: `${tourProgress}%` }} />
          </div>
          <button
            type="button"
            className="trailer__skip"
            onClick={stopTour}
            aria-label="Skip trailer"
          >
            Skip
          </button>

          {tourStepConfig?.isOutro ? (
            <div key="outro" className="trailer__slide trailer__slide--outro">
              <h2 className="trailer__title trailer__title--outro">
                <TypingText text={tourStepConfig.title} speed={60} delay={200} tag="span" showCursor={false} />
              </h2>
              <p className="trailer__message trailer__message--outro trailer__message--anim" style={{ animationDelay: '1.4s' }}>{tourStepConfig.message}</p>
              <div className="trailer__outro-actions">
                <a href={TIMELINE.cta.href} className="trailer__cta trailer__cta--anim" style={{ animationDelay: '2.8s' }}>
                  {TIMELINE.cta.label}
                </a>
                <button type="button" className="trailer__end-btn trailer__end-btn--anim" style={{ animationDelay: '2.8s' }} onClick={stopTour}>
                  End presentation
                </button>
              </div>
            </div>
          ) : tourStepConfig ? (
            (() => {
              const headlineDuration = getHeadlineDurationMs(tourStepConfig);
              const bulletStagger = TOUR_TIMING.bulletAnimMs + TOUR_TIMING.bulletReadPauseMs;
              const bulletDelays = tourStepConfig.steps.map((_, i) => headlineDuration + i * bulletStagger);
              const messageDelay = headlineDuration + tourStepConfig.steps.length * bulletStagger + TOUR_TIMING.messageDelayAfterLastBulletMs;
              return (
                <div
                  key={tourStepIndex}
                  className="trailer__slide"
                  role="region"
                  aria-live="polite"
                  aria-label={`Step ${tourStepIndex + 1} of ${TOUR_STORY.length}`}
                >
                  <TrailerSlideIcon stepIndex={tourStepIndex} />
                  <h2 className="trailer__title trailer__title--typing">
                    {tourStepConfig.headlinePhases ? (
                      <TypingReveal
                        phases={tourStepConfig.headlinePhases}
                        typeSpeed={55}
                        deleteSpeed={40}
                        delay={TOUR_TIMING.headlineDelay}
                        tag="span"
                        showCursor={true}
                      />
                    ) : (
                      <TypingText
                        text={tourStepConfig.title}
                        speed={TOUR_TIMING.headlineTypeSpeed}
                        delay={TOUR_TIMING.headlineDelay}
                        tag="span"
                        showCursor={true}
                      />
                    )}
                  </h2>
                  <ul className="trailer__bullets">
                    {tourStepConfig.steps.map((step, i) => (
                      <li key={i} className="trailer__bullet" style={{ animationDelay: `${bulletDelays[i] / 1000}s` }}>{step}</li>
                    ))}
                  </ul>
                  <p className="trailer__message trailer__message--anim" style={{ animationDelay: `${messageDelay / 1000}s` }}>{tourStepConfig.message}</p>
                </div>
              );
            })()
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="app app--fullscreen">
      <Sidebar activeActionId={sidebarAction} onAction={setSidebarAction} />

      <div className="app__content">
        <header className="app__header app__header--compact">
          <div className="app__header-inner">
            <h1 className="app__title">ISD Store</h1>
            <p className="app__subtitle">{VIEW_LABELS[sidebarAction] ?? sidebarAction}</p>
            {isSystemMap && (
              <>
                <button type="button" className="app__tour-cta" onClick={startTour}>
                  See the proposal in 60 seconds
                </button>
                <button type="button" className="app__presentation-btn" onClick={() => setPresentationMode(true)}>
                  Presentation mode
                </button>
                <button type="button" className="app__export-btn" onClick={handleExportDiagram}>
                  Export diagram
                </button>
              </>
            )}
          </div>
        </header>

        <main className="app__main">
          {renderMain()}
        </main>

        {narrative && isSystemMap && (
          <div className="app__floating-panel" role="complementary" key={tourActive ? `tour-${tourStepIndex}` : 'hover'}>
            <p className="app__floating-anchor">{ANCHOR_LINE}</p>
            <h3 className="app__floating-title">{narrative.title}</h3>
            <ol className="app__floating-steps">
              {narrative.steps.map((step, i) => (
                <li key={i} className="app__floating-step">{step}</li>
              ))}
            </ol>
            <p className="app__floating-message">{narrative.message}</p>
          </div>
        )}

        {boxDetail && isSystemMap && (
          <div className="app__box-detail-panel">
            <button type="button" className="app__box-detail-close" onClick={() => setBoxDetailId(null)} aria-label="Close">×</button>
            <p className="app__box-detail-one">{boxDetail.oneLiner}</p>
            {boxDetail.bullets && (
              <ul className="app__box-detail-bullets">
                {boxDetail.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        <footer className="app__footer app__footer--strip">
          <span>IE Global</span>
          <span className="app__footer-dot" aria-hidden />
          <span>ISD Store proposal</span>
          <span className="app__footer-compliance">GDPR · EU hosted · No lock-in</span>
        </footer>
      </div>
    </div>
  );
}

export default App;
