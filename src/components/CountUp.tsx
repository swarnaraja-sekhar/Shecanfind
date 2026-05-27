import { useEffect, useRef, useState } from 'react';

interface CountUpProps {
  end: number;
  duration?: number; // seconds
  suffix?: string;
}

export default function CountUp({ end, duration = 1.2, suffix = '' }: CountUpProps) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start: number | null = null;
          const from = 0;
          const to = end;

          const step = (timestamp: number) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / (duration * 1000), 1);
            const current = Math.floor(progress * (to - from) + from);
            setValue(current);
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setValue(to);
            }
          };

          requestAnimationFrame(step);
          obs.disconnect();
        }
      });
    });

    obs.observe(el);
    return () => obs.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{value}{suffix}</span>;
}
