"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

export function AnimatedCounter({ 
  value, 
  prefix = "", 
  suffix = "" 
}: { 
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const [hasMounted, setHasMounted] = useState(false);
  const springValue = useSpring(0, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    setHasMounted(true);
    springValue.set(value);
  }, [springValue, value]);

  const display = useTransform(springValue, (current) => {
    if (!hasMounted) return `${prefix}0${suffix}`;
    // Format number with commas
    const formatted = Math.floor(current).toLocaleString();
    return `${prefix}${formatted}${suffix}`;
  });

  return <motion.span>{display}</motion.span>;
}
