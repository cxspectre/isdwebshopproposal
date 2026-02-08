import type { ReactNode } from 'react';

/** Floating background shapes — slow drift and rotate */
export function TrailerFloatingShapes() {
  return (
    <div className="trailer__floating" aria-hidden>
      <div className="trailer__shape trailer__shape--1" />
      <div className="trailer__shape trailer__shape--2" />
      <div className="trailer__shape trailer__shape--3" />
      <div className="trailer__shape trailer__shape--4" />
      <div className="trailer__shape trailer__shape--5" />
      <svg className="trailer__line trailer__line--1" viewBox="0 0 400 2" preserveAspectRatio="none">
        <line x1="0" y1="1" x2="400" y2="1" stroke="url(#trailer-line-grad)" strokeWidth="2" strokeDasharray="400" strokeDashoffset="400" className="trailer__line-draw" />
        <defs>
          <linearGradient id="trailer-line-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--accent-cyan-bright)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/** Per-slide icon that scales and rotates in */
export function TrailerSlideIcon({ stepIndex }: { stepIndex: number }) {
  const icons: ReactNode[] = [
    /* 0 This is the moment — star / burst */
    <svg key="0" className="trailer__slide-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M32 8v8M32 48v8M8 32h8M48 32h8M14 14l5.6 5.6M44.4 44.4L50 50M14 50l5.6-5.6M44.4 19.6L50 14" className="trailer__icon-draw" />
      <circle cx="32" cy="32" r="12" className="trailer__icon-draw" />
    </svg>,
    /* 1 One store. Two lanes — two parallel lines */
    <svg key="1" className="trailer__slide-icon" viewBox="0 0 64 40" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="4" y="4" width="24" height="32" rx="2" className="trailer__icon-draw" />
      <rect x="36" y="4" width="24" height="32" rx="2" className="trailer__icon-draw" />
    </svg>,
    /* 2 How it works — flow arrows */
    <svg key="2" className="trailer__slide-icon" viewBox="0 0 64 32" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M8 16h12M44 16h12M20 16l4-4M20 16l4 4M40 16l-4-4M40 16l-4 4" className="trailer__icon-draw" />
      <circle cx="32" cy="16" r="6" className="trailer__icon-draw" />
    </svg>,
    /* 3 What you keep — shield */
    <svg key="3" className="trailer__slide-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M32 8l24 12v14c0 16-10 28-24 32-14-4-24-16-24-32V20l24-12z" className="trailer__icon-draw" />
    </svg>,
    /* 4 Why work with us — handshake / check */
    <svg key="4" className="trailer__slide-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M16 32l8 8 24-24" className="trailer__icon-draw" />
      <circle cx="32" cy="32" r="20" className="trailer__icon-draw" />
    </svg>,
  ];
  const idx = Math.min(stepIndex, icons.length - 1);
  return <div className="trailer__slide-icon-wrap">{icons[idx]}</div>;
}
