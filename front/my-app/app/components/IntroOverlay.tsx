"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Logo } from "./logo";

export default function IntroOverlay() {
  const [finished, setFinished] = useState(false);
  const reducedMotion = useReducedMotion();
  const visible = !finished && !reducedMotion;

  useEffect(() => {
    if (!visible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [visible]);

  function finishIntro() {
    setFinished(true);
  }

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#0E0E0E]"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 4, duration: 1.8, ease: [0.4, 0, 0.2, 1] }}
      onAnimationComplete={finishIntro}
      style={{ willChange: "opacity" }}
    >
      <motion.div
        className="pointer-events-none absolute h-[min(90vw,640px)] w-[min(90vw,640px)] rounded-full bg-[radial-gradient(circle,rgba(197,168,128,0.14)_0%,transparent_68%)]"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.85, 1, 1.05, 1.05] }}
        transition={{
          duration: 5.8,
          times: [0, 0.18, 0.69, 1],
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{ willChange: "transform, opacity" }}
      />
      <motion.div
        className="relative flex flex-col items-center px-6 text-center"
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{
          opacity: [0, 1, 1, 0],
          scale: [0.96, 1, 1, 1],
          y: [12, 0, 0, 0],
        }}
        transition={{
          duration: 5.8,
          times: [0, 0.12, 0.69, 1],
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{ willChange: "transform, opacity" }}
      >
        <Logo className="h-40 w-40 sm:h-48 sm:w-48" isAnimated />
        <motion.div
          className="mt-8"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          style={{ willChange: "transform, opacity" }}
        >
          <p className="text-2xl font-medium tracking-[0.25em] text-[#E5D2B3] sm:text-3xl sm:tracking-[0.32em]">
            PETRUŠIĆ
            <span className="mt-3 block text-[10px] font-medium tracking-[0.6em] text-[#C5A880] sm:text-xs">
              GRADNJA
            </span>
          </p>
          <motion.div
            className="mx-auto mt-7 h-px w-20 origin-center bg-gradient-to-r from-transparent via-[#C5A880] to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              delay: 1.6,
              duration: 1.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{ willChange: "transform" }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
