import { useState } from 'react';

export type SidebarActionId =
  | 'overview'
  | 'system-map'
  | 'summary'
  | 'pricing'
  | 'timeline'
  | string;

const ACTIONS: { id: SidebarActionId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'system-map', label: 'System map' },
  { id: 'summary', label: 'Proposal summary' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'timeline', label: 'Timeline & next steps' },
];

interface SidebarProps {
  activeActionId?: SidebarActionId | null;
  onAction?: (id: SidebarActionId) => void;
}

export function Sidebar({ activeActionId = 'overview', onAction }: SidebarProps) {
  const [ieLogoError, setIeLogoError] = useState(false);
  const [ieLogoLoaded, setIeLogoLoaded] = useState(false);
  const [isdLogoError, setIsdLogoError] = useState(false);
  const [isdLogoLoaded, setIsdLogoLoaded] = useState(false);

  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="sidebar__top">
        <div className="sidebar__logo sidebar__logo--ie">
          <img
            src="/logo-ie-global.png"
            alt="IE Global"
            className="sidebar__logo-img"
            style={{ display: ieLogoError ? 'none' : 'block', visibility: ieLogoLoaded ? 'visible' : 'hidden' }}
            onLoad={() => setIeLogoLoaded(true)}
            onError={() => setIeLogoError(true)}
          />
          {(!ieLogoLoaded || ieLogoError) && <span className="sidebar__logo-fallback">IE Global</span>}
        </div>

        <nav className="sidebar__nav" aria-label="Sub actions">
          {ACTIONS.map((action) => (
            <button
              key={action.id}
              type="button"
              className={`sidebar__action ${activeActionId === action.id ? 'sidebar__action--active' : ''}`}
              onClick={() => onAction?.(action.id)}
            >
              {action.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="sidebar__bottom">
        <div className="sidebar__logo sidebar__logo--isd">
          <img
            src="/logo-isd.svg"
            alt="ISD"
            className="sidebar__logo-img"
            style={{ display: isdLogoError ? 'none' : 'block', visibility: isdLogoLoaded ? 'visible' : 'hidden' }}
            onLoad={() => setIsdLogoLoaded(true)}
            onError={() => setIsdLogoError(true)}
          />
          {(!isdLogoLoaded || isdLogoError) && <span className="sidebar__logo-fallback">ISD</span>}
        </div>
      </div>
    </aside>
  );
}
