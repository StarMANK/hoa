"use client";
import { useRef, type CSSProperties, type ReactNode } from "react";
import type { Variants } from "motion/react";
import { AnimatePresence, motion, useInView } from "motion/react";

const getFilter = (v: unknown): string | undefined =>
  typeof v === "function" || v == null ? undefined : (v as { filter?: string }).filter

export function BlurFade({
  children,
  className,
  variant,
  duration = 0.4,
  delay = 0,
  offset = 6,
  direction = "down",
  inView = false,
  inViewMargin = "-50px",
  blur = "6px",
  ...props
}: {
  children: ReactNode;
  className?: string;
  variant?: Variants;
  duration?: number;
  delay?: number;
  offset?: number;
  direction?: "down" | "up" | "left" | "right";
  inView?: boolean;
  inViewMargin?: string;
  blur?: string;
} & Record<string, unknown>) {
  const ref = useRef(null)
  const inViewResult = useInView(ref, { once: true, margin: inViewMargin as never })
  const isInView = !inView || inViewResult
  const defaultVariants = {
    hidden: {
      [direction === "left" || direction === "right" ? "x" : "y"]:
        direction === "right" || direction === "down" ? -offset : offset,
      opacity: 0,
      filter: `blur(${blur})`,
    },
    visible: {
      [direction === "left" || direction === "right" ? "x" : "y"]: 0,
      opacity: 1,
      filter: `blur(0px)`,
    },
  }
  const combinedVariants = variant ?? defaultVariants

  const hiddenFilter = getFilter((combinedVariants as Variants).hidden)
  const visibleFilter = getFilter((combinedVariants as Variants).visible)

  const shouldTransitionFilter =
    hiddenFilter != null &&
    visibleFilter != null &&
    hiddenFilter !== visibleFilter

  return (
    <AnimatePresence>
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        exit="hidden"
        variants={combinedVariants as Variants}
        transition={{
          delay: 0.04 + delay,
          duration,
          ease: "easeOut",
          ...(shouldTransitionFilter ? { filter: { duration } } : {}),
        }}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
