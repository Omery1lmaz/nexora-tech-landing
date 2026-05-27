import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
}

export function AnimatedCounter({ value, suffix = "", prefix = "" }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 100,
  });
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [motionValue, isInView, value]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        // Format depending on the value, if it's 2.5 million it needs to be 2,5
        // but let's just do a simple string replace or fixed decimal for specific stats if needed
        // For our use case: 120, 2.5, 98, 24
        let formatted = "";
        if (value === 2.5) {
          formatted = latest.toFixed(1).replace(".", ",");
        } else {
          formatted = Math.floor(latest).toString();
        }
        ref.current.textContent = `${prefix}${formatted}${suffix}`;
      }
    });
  }, [springValue, suffix, prefix, value]);

  return <span ref={ref}>{prefix}0{suffix}</span>;
}