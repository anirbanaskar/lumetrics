// src/components/CountUp.jsx
import React, { useEffect, useRef, useState } from "react";

const CountUp = ({ target = 0, duration = 1600, suffix = "" }) => {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    let rafId;
    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      setValue(current);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    const start = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      rafId = requestAnimationFrame(step);
    };

    const el = ref.current;
    if (!el) return;

    // Start when element is visible (so it animates on scroll)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
      },
      { threshold: 0.25 }
    );
    observer.observe(el);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [target, duration]);

  const formatted = new Intl.NumberFormat().format(value);

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
};

export default CountUp;
