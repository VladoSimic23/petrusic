"use client";

import { useId } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

interface LogoProps {
  className?: string;
  isAnimated?: boolean;
  variant?: "full" | "navbar";
}

const architecturalEase = [0.16, 1, 0.3, 1] as const;

const frameVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1.8, ease: architecturalEase },
  },
};

const letterVariants: Variants = {
  hidden: { pathLength: 0, fillOpacity: 0, opacity: 0 },
  visible: (index: number) => ({
    pathLength: 1,
    fillOpacity: 1,
    opacity: 1,
    transition: {
      pathLength: {
        delay: 0.25 + index * 0.2,
        duration: 1.7,
        ease: architecturalEase,
      },
      fillOpacity: {
        delay: 1.6 + index * 0.2,
        duration: 0.9,
        ease: architecturalEase,
      },
      opacity: { delay: 0.25 + index * 0.2, duration: 0.5 },
    },
  }),
};

const detailVariants: Variants = {
  hidden: { opacity: 0, scaleX: 0 },
  visible: {
    opacity: 1,
    scaleX: 1,
    transition: { delay: 1.9, duration: 0.8, ease: architecturalEase },
  },
};

export function Logo({
  className = "w-24 h-24",
  isAnimated = false,
  variant = "full",
}: LogoProps) {
  const gradientId = useId();
  const reducedMotion = useReducedMotion();
  const isNavbar = variant === "navbar";
  const gold = `url(#${gradientId})`;

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <motion.svg
        viewBox={isNavbar ? "28 25 104 104" : "0 0 160 160"}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Petrušić Gradnja — PG monogram"
        className={
          isNavbar
            ? "h-full w-full"
            : "h-full w-full drop-shadow-[0_8px_24px_rgba(197,168,128,0.12)]"
        }
        initial={isAnimated && !reducedMotion ? "hidden" : false}
        animate="visible"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="20"
            y1="16"
            x2="140"
            y2="144"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F4E4C9" />
            <stop offset="35%" stopColor="#D8BB91" />
            <stop offset="65%" stopColor="#C5A880" />
            <stop offset="100%" stopColor="#8B683C" />
          </linearGradient>
        </defs>

        {!isNavbar && (
          <>
            <path d="M22 22H138V138H22Z" fill="#141414" />
            <motion.path
              d="M80 12H148V148H12V12H80"
              stroke={gold}
              strokeWidth="1.2"
              variants={frameVariants}
            />
            <motion.path
              d="M42 22H22V42M118 22H138V42M138 118V138H118M42 138H22V118"
              stroke={gold}
              strokeWidth="2"
              variants={frameVariants}
            />
          </>
        )}

        <motion.path
          d="M36 110V44H70L84 58V80L70 94H48V110H36ZM48 56V82H65L72 75V63L65 56H48Z"
          fill={gold}
          fillRule="evenodd"
          clipRule="evenodd"
          stroke={gold}
          strokeWidth={isNavbar ? 0 : 0.8}
          strokeLinejoin="miter"
          variants={letterVariants}
          custom={0}
        />
        <motion.path
          d="M124 44H100L86 58V96L100 110H124V76H104V88H112V98H105L98 91V63L105 56H124V44Z"
          fill={gold}
          stroke={gold}
          strokeWidth={isNavbar ? 0 : 0.8}
          strokeLinejoin="miter"
          variants={letterVariants}
          custom={1}
        />

        {!isNavbar && (
          <>
            <motion.path
              d="M36 124H70M90 124H124"
              stroke={gold}
              strokeWidth="1"
              variants={detailVariants}
              style={{ transformOrigin: "80px 124px" }}
            />
            <motion.path
              d="M80 120L84 124L80 128L76 124Z"
              fill={gold}
              variants={detailVariants}
              style={{ transformOrigin: "80px 124px" }}
            />
          </>
        )}
      </motion.svg>
    </div>
  );
}
