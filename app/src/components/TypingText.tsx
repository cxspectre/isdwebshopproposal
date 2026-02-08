import { useState, useEffect } from 'react';

interface TypingTextProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  showCursor?: boolean;
  tag?: 'span' | 'h2' | 'p';
}

export function TypingText({
  text,
  speed = 45,
  delay = 0,
  className = '',
  showCursor = true,
  tag: Tag = 'span',
}: TypingTextProps) {
  const [visibleLength, setVisibleLength] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    setVisibleLength(0);
    setStarted(false);
  }, [text]);

  useEffect(() => {
    if (visibleLength >= text.length) return;
    const startTimer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(startTimer);
  }, [delay, text.length, visibleLength]);

  useEffect(() => {
    if (!started || visibleLength >= text.length) return;
    const t = setInterval(() => {
      setVisibleLength((prev) => Math.min(prev + 1, text.length));
    }, speed);
    return () => clearInterval(t);
  }, [started, visibleLength, text.length, speed]);

  const visible = text.slice(0, visibleLength);
  const cursor = showCursor && visibleLength < text.length;

  return (
    <Tag className={className}>
      {visible}
      {cursor && <span className="typing-cursor" aria-hidden>|</span>}
    </Tag>
  );
}
