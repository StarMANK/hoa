"use client";
import { motion, useScroll, type MotionProps } from "motion/react";
import type { Ref } from "react";

import { cn } from "@/lib/utils.js"

export function ScrollProgress({
  className,
  ref,
  ...props
}: { className?: string; ref?: Ref<HTMLDivElement> } & MotionProps & Record<string, unknown>) {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      ref={ref}
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-1 origin-left bg-white",
        className
      )}
      style={{
        scaleX: scrollYProgress,
        transformOrigin: "left",
      }}
      aria-hidden="true"
      {...props}
    />
  )
}
