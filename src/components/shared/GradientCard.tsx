"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GradientCardProps {
  children: React.ReactNode;
  className?: string;
  gradient?: string;
  hoverEffect?: boolean;
}

export function GradientCard({ 
  children, 
  className, 
  gradient = "from-indigo-500/10 via-slate-900/50 to-slate-900",
  hoverEffect = true 
}: GradientCardProps) {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -5 } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn(
        "relative overflow-hidden rounded-2xl p-[1px]",
        className
      )}
    >
      <div className={cn(
        "absolute inset-0 bg-gradient-to-br opacity-50",
        gradient
      )} />
      <div className="relative h-full w-full rounded-2xl glass-card p-6">
        {children}
      </div>
    </motion.div>
  );
}
