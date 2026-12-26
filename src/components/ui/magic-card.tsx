import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { useCallback, useEffect, useRef } from "react"
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";

import { cn } from "@/lib/utils.js"

function isOrbMode(props: MagicCardProps): boolean {
  return props.mode === "orb"
}

/**
 * @param props.onPointerMove - Called when the pointer moves across the card.
 * @param props.onPointerEnter - Called when the pointer enters the card.
 * @param props.onPointerLeave - Called when the pointer leaves the card.
 */
interface MagicCardProps {
  children: ReactNode;
  className?: string;
  gradientSize?: number;
  gradientColor?: string;
  gradientOpacity?: number;
  gradientFrom?: string;
  gradientTo?: string;
  mode?: "gradient" | "orb";
  glowFrom?: string;
  glowTo?: string;
  glowAngle?: number;
  glowSize?: number;
  glowBlur?: number;
  glowOpacity?: number;
  style?: CSSProperties;
  onPointerMove?: (e: ReactPointerEvent) => void;
  onPointerEnter?: (e: ReactPointerEvent) => void;
  onPointerLeave?: (e: ReactPointerEvent) => void;
  [key: string]: unknown;
}

export function MagicCard(props: MagicCardProps) {
  const {
    children,
    className,
    gradientSize = 200,
    gradientColor = "rgba(255, 255, 255, 0.12)",
    gradientOpacity = 0.8,
    gradientFrom = "rgba(255, 255, 255, 0.12)",
    gradientTo = "rgba(255, 255, 255, 0.12)",
    mode = "gradient",
    glowFrom: rawGlowFrom,
    glowTo: rawGlowTo,
    glowAngle: rawGlowAngle,
    glowSize: rawGlowSize,
    glowBlur: rawGlowBlur,
    glowOpacity: rawGlowOpacity,
    style,
    onPointerMove,
    onPointerEnter,
    onPointerLeave,
    ...rest
  } = props

  const glowFrom = isOrbMode(props) ? (rawGlowFrom ?? "rgba(255, 255, 255, 0.12)") : "rgba(255, 255, 255, 0.12)"
  const glowTo = isOrbMode(props) ? (rawGlowTo ?? "rgba(255, 255, 255, 0.12)") : "rgba(255, 255, 255, 0.12)"
  const glowAngle = isOrbMode(props) ? (rawGlowAngle ?? 90) : 90
  const glowSize = isOrbMode(props) ? (rawGlowSize ?? 420) : 420
  const glowBlur = isOrbMode(props) ? (rawGlowBlur ?? 60) : 60
  const glowOpacity = isOrbMode(props) ? (rawGlowOpacity ?? 0.9) : 0.9

  const prefersReducedMotion = useReducedMotion()

  const mouseX = useMotionValue(-gradientSize)
  const mouseY = useMotionValue(-gradientSize)

  const orbX = useSpring(mouseX, { stiffness: 250, damping: 30, mass: 0.6 })
  const orbY = useSpring(mouseY, { stiffness: 250, damping: 30, mass: 0.6 })
  const orbVisible = useSpring(0, { stiffness: 300, damping: 35 })

  const borderBackground = useMotionTemplate`
    linear-gradient(#0b0f11 0 0) padding-box,
    radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px,
      ${gradientFrom},
      ${gradientTo},
      var(--color-border) 100%
    ) border-box
  `

  const gradientBackground = useMotionTemplate`
    radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px,
      ${gradientColor},
      transparent 100%
    )
  `

  const modeRef = useRef(mode)
  const glowOpacityRef = useRef(glowOpacity)
  const gradientSizeRef = useRef(gradientSize)
  const prefersReducedMotionRef = useRef(prefersReducedMotion)
  const detachGlobalListenersRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    modeRef.current = mode
  }, [mode])

  useEffect(() => {
    glowOpacityRef.current = glowOpacity
  }, [glowOpacity])

  useEffect(() => {
    gradientSizeRef.current = gradientSize
  }, [gradientSize])

  useEffect(() => {
    prefersReducedMotionRef.current = prefersReducedMotion
  }, [prefersReducedMotion])

  const detachGlobalListeners = useCallback(() => {
    detachGlobalListenersRef.current?.()
    detachGlobalListenersRef.current = null
  }, [])

  const reset = useCallback(
    (reason: string = "leave") => {
      if (reason !== "enter") {
        detachGlobalListeners()
      }

      const currentMode = modeRef.current

      if (currentMode === "orb") {
        if (reason === "enter" && !prefersReducedMotionRef.current) {
          orbVisible.set(glowOpacityRef.current)
        } else {
          orbVisible.set(0)
        }
        return
      }

      const off = -gradientSizeRef.current
      mouseX.set(off)
      mouseY.set(off)
    },
    [detachGlobalListeners, mouseX, mouseY, orbVisible]
  )

  const attachGlobalListeners = useCallback(() => {
    if (detachGlobalListenersRef.current) return

    const handleGlobalPointerOut = (e: PointerEvent) => {
      if (!e.relatedTarget) reset("global")
    }
    const handleBlur = () => reset("global")
    const handleVisibility = () => {
      if (document.visibilityState !== "visible") reset("global")
    }

    window.addEventListener("pointerout", handleGlobalPointerOut)
    window.addEventListener("blur", handleBlur)
    document.addEventListener("visibilitychange", handleVisibility)

    detachGlobalListenersRef.current = () => {
      window.removeEventListener("pointerout", handleGlobalPointerOut)
      window.removeEventListener("blur", handleBlur)
      document.removeEventListener("visibilitychange", handleVisibility)
    }
  }, [reset])

  const updatePointerPosition = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect()
      mouseX.set(e.clientX - rect.left)
      mouseY.set(e.clientY - rect.top)
    },
    [mouseX, mouseY]
  )

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      onPointerMove?.(e)
      if (prefersReducedMotionRef.current) return
      updatePointerPosition(e)
    },
    [onPointerMove, updatePointerPosition]
  )

  const handlePointerEnter = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      onPointerEnter?.(e)
      if (prefersReducedMotionRef.current) return
      updatePointerPosition(e)
      attachGlobalListeners()
      if (modeRef.current === "orb") {
        orbVisible.set(glowOpacityRef.current)
      }
    },
    [attachGlobalListeners, onPointerEnter, orbVisible, updatePointerPosition]
  )

  const handlePointerLeave = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      onPointerLeave?.(e)
      reset("leave")
    },
    [onPointerLeave, reset]
  )

  useEffect(() => {
    reset("init")
    if (prefersReducedMotion) {
      orbVisible.jump(0)
    }
    return detachGlobalListeners
  }, [detachGlobalListeners, orbVisible, prefersReducedMotion, reset])

  const gradientStyle: CSSProperties = {
    background: gradientBackground,
    "--gradient-opacity": gradientOpacity,
  } as unknown as CSSProperties;
  // Achromatic shell: white border ring, night fill; the gradient overlay sits
  // above the fill (z-30) while children render above it (z-40).
  const shellClassName = "border-white/20 bg-[#0b0f11] text-white"

  return (
    <motion.div
      {...rest}
      className={cn(
        "group focus-visible:ring-white relative isolate overflow-hidden rounded-xl border border-transparent focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset",
        shellClassName,
        className
      )}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerEnter={handlePointerEnter}
      style={{
        ...style,
        background: borderBackground,
      }}
    >
      <div
        aria-hidden="true"
        className="bg-[#0b0f11] absolute inset-px z-20 rounded-[inherit]"
      />

      {mode === "gradient" && (
        <motion.div
          aria-hidden="true"
          suppressHydrationWarning
          className="pointer-events-none absolute inset-px z-30 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-(--gradient-opacity) motion-reduce:transition-none"
          style={gradientStyle}
        />
      )}

      {mode === "orb" && (
        <motion.div
          suppressHydrationWarning
          aria-hidden="true"
          className="pointer-events-none absolute z-30 mix-blend-multiply dark:mix-blend-screen"
          style={{
            width: glowSize,
            height: glowSize,
            x: orbX,
            y: orbY,
            translateX: "-50%",
            translateY: "-50%",
            borderRadius: 9999,
            filter: `blur(${glowBlur}px)`,
            opacity: orbVisible,
            background: `linear-gradient(${glowAngle}deg, ${glowFrom}, ${glowTo})`,
            willChange: "transform, opacity",
          }}
        />
      )}
      <div className="relative z-40">{children}</div>
    </motion.div>
  )
}
