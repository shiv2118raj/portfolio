"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const mediaQuery = window.matchMedia("(pointer: fine) and (min-width: 1024px)");
    const updateEnabled = () => setEnabled(mediaQuery.matches);
    updateEnabled();

    mediaQuery.addEventListener("change", updateEnabled);
    return () => mediaQuery.removeEventListener("change", updateEnabled);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const onMouseMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      if (!isVisible) setIsVisible(true);

      const target = event.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, input, textarea, [role='button'], [data-cursor='interactive']"
      );
      setIsHoveringInteractive(Boolean(interactive));
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [enabled, cursorX, cursorY, isVisible]);

  if (!enabled || prefersReducedMotion || !isVisible) {
    return null;
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80]">
      {/* Outer ring */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHoveringInteractive ? 42 : 26,
          height: isHoveringInteractive ? 42 : 26,
          borderColor: isHoveringInteractive
            ? "rgba(13, 148, 136, 0.7)"
            : "rgba(100, 116, 139, 0.35)",
          backgroundColor: isHoveringInteractive
            ? "rgba(13, 148, 136, 0.08)"
            : "transparent",
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="fixed rounded-full border shadow-[0_0_18px_rgba(13,148,136,0.14)]"
      />
      {/* Inner dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHoveringInteractive ? 0.55 : 1,
        }}
        className="fixed h-1.5 w-1.5 rounded-full bg-teal-600 shadow-[0_0_8px_rgba(13,148,136,0.65)]"
      />
    </div>
  );
}
