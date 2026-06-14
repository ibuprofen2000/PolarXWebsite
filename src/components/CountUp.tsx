import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  target: number | null;
  format?: (n: number) => string;
  duration?: number;
  className?: string;
}

/** Counts up to `target` with an ease-out cubic once scrolled into view. */
export function CountUp({
  target,
  format = (n) => n.toLocaleString("en-US"),
  duration = 1400,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState("—");
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || target == null || isNaN(target)) return;

    const run = () => {
      if (started.current) return;
      started.current = true;
      const startTime = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - startTime) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        const v = Math.floor(target * eased);
        setDisplay(format(v));
        if (p < 1) requestAnimationFrame(tick);
        else setDisplay(format(target));
      };
      requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run();
            obs.disconnect();
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -10% 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration, format]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
