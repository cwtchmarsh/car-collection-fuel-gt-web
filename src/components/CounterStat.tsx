import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { useEffect } from 'react';

interface CounterStatProps {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export const CounterStat = ({ label, value, prefix = '', suffix = '', decimals = 0 }: CounterStatProps) => {
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => `${prefix}${latest.toFixed(decimals)}${suffix}`);

  useEffect(() => {
    const controls = animate(motionValue, value, { duration: 0.8, ease: 'easeOut' });
    return () => controls.stop();
  }, [motionValue, value]);

  return (
    <div className="stat-block">
      <span>{label}</span>
      <motion.strong>{rounded}</motion.strong>
    </div>
  );
};
