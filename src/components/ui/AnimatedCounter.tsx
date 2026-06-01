import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useMotionValue } from 'framer-motion';

interface Props {
  value: number;
  duration?: number;
  suffix?: string;
  className?: string;
}

/**
 * Smoothly counts from 0 up to `value` when the element scrolls into view.
 */
export function AnimatedCounter({ value, duration = 1.4, suffix = '', className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const motionValue = useMotionValue(0);
  const [display, setDisplay] = useState(value);

  // Start the count-up animation from 0 once visible
  useEffect(() => {
    if (!inView) return;
    motionValue.set(0);
    const controls = animate(motionValue, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
    });
    return controls.stop;
  }, [inView, value, duration, motionValue]);

  // Sync display from motion value
  useEffect(() => {
    return motionValue.on('change', (latest) => {
      setDisplay(Math.round(latest));
    });
  }, [motionValue]);

  // Fallback: if useInView never fires (e.g. measurement issue), show final value
  useEffect(() => {
    const t = setTimeout(() => {
      if (!inView) setDisplay(value);
    }, 2000);
    return () => clearTimeout(t);
  }, [inView, value]);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}
