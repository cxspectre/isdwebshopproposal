import { useState, useEffect, useRef } from 'react';

export type TypingPhase =
  | { type: 'type'; text: string }
  | { type: 'pause'; ms: number }
  | { type: 'delete'; count: number };

interface TypingRevealProps {
  phases: TypingPhase[];
  typeSpeed?: number;
  deleteSpeed?: number;
  delay?: number;
  className?: string;
  showCursor?: boolean;
  tag?: 'span' | 'h2' | 'p';
}

function getDisplayText(
  phases: TypingPhase[],
  phaseIndex: number,
  withinPhase: number,
  completedBase: string
): string {
  if (phaseIndex >= phases.length) return completedBase;
  const phase = phases[phaseIndex];
  if (phase.type === 'type') return completedBase + phase.text.slice(0, withinPhase);
  if (phase.type === 'delete') return completedBase.slice(0, Math.max(0, completedBase.length - withinPhase));
  return completedBase;
}

export function TypingReveal({
  phases,
  typeSpeed = 50,
  deleteSpeed = 35,
  delay = 0,
  className = '',
  showCursor = true,
  tag: Tag = 'span',
}: TypingRevealProps) {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [withinPhase, setWithinPhase] = useState(0);
  const [completedBase, setCompletedBase] = useState('');
  const [started, setStarted] = useState(false);
  const delayDone = useRef(false);

  useEffect(() => {
    setPhaseIndex(0);
    setWithinPhase(0);
    setCompletedBase('');
    setStarted(false);
    delayDone.current = false;
  }, [phases]);

  useEffect(() => {
    if (delayDone.current || delay === 0) {
      delayDone.current = true;
      setStarted(true);
      return;
    }
    const t = setTimeout(() => {
      delayDone.current = true;
      setStarted(true);
    }, delay);
    return () => clearTimeout(t);
  }, [delay]);

  useEffect(() => {
    if (!started || phaseIndex >= phases.length) return;
    const phase = phases[phaseIndex];

    if (phase.type === 'pause') {
      const t = setTimeout(() => {
        setPhaseIndex((p) => p + 1);
        setWithinPhase(0);
      }, phase.ms);
      return () => clearTimeout(t);
    }

    if (phase.type === 'type') {
      if (withinPhase >= phase.text.length) {
        setCompletedBase((prev) => prev + phase.text);
        setPhaseIndex((p) => p + 1);
        setWithinPhase(0);
        return;
      }
      const t = setInterval(() => setWithinPhase((w) => w + 1), typeSpeed);
      return () => clearInterval(t);
    }

    if (phase.type === 'delete') {
      if (withinPhase >= phase.count) {
        setCompletedBase((prev) => prev.slice(0, -phase.count));
        setPhaseIndex((p) => p + 1);
        setWithinPhase(0);
        return;
      }
      const t = setInterval(() => setWithinPhase((w) => w + 1), deleteSpeed);
      return () => clearInterval(t);
    }

    return undefined;
  }, [started, phaseIndex, withinPhase, phases, typeSpeed, deleteSpeed]);

  const displayText = getDisplayText(phases, phaseIndex, withinPhase, completedBase);
  const phase = phases[phaseIndex];
  const cursor =
    showCursor &&
    phaseIndex < phases.length &&
    (phase?.type === 'type' || phase?.type === 'delete');

  return (
    <Tag className={className}>
      {displayText}
      {cursor && <span className="typing-cursor" aria-hidden>|</span>}
    </Tag>
  );
}
