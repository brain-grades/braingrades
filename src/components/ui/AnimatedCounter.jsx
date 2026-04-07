import { useEffect, useRef } from 'react';
import { useInView, animate } from 'motion/react';

export default function AnimatedCounter({ text }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });
  
  // Extract number and suffix (e.g., "50+", "10k+", "98%")
  const match = text.match(/^([\d.,]+)(.*)$/);
  
  if (!match) return <span>{text}</span>;
  
  const numStr = match[1].replace(/,/g, '');
  const num = parseFloat(numStr);
  const suffix = match[2];
  const isFloat = numStr.includes('.');

  useEffect(() => {
    if (isInView && ref.current) {
      animate(0, num, {
        duration: 0.8, // Faster, immediate duration
        ease: "easeOut",
        onUpdate: (latest) => {
          if (ref.current) {
            const formatted = isFloat ? latest.toFixed(1) : Math.floor(latest);
            ref.current.textContent = `${formatted}${suffix}`;
          }
        }
      });
    }
  }, [isInView, num, suffix, isFloat]);

  return <span ref={ref}>0{suffix}</span>;
}
