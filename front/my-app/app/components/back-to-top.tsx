"use client";

import { useLanguage } from "./language-provider";
import { isMotionDisabled } from "./motion-preference";

export default function BackToTop() {
  const { language } = useLanguage();
  const label = language === "en" ? "To top" : "Na vrh";

  return (
    <button
      className="back-to-top"
      type="button"
      aria-label={label}
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: isMotionDisabled() ? "instant" : "smooth",
        })
      }
    >
      <span aria-hidden="true">↑</span>
      <span>{label}</span>
    </button>
  );
}
