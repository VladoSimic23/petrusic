import { useSyncExternalStore } from "react";

// Mobilni dio upita mora ostati usklađen s blokom "Mobilni prikaz: bez animacija" u globals.css.
const MOTION_DISABLED_QUERY =
  "(prefers-reduced-motion: reduce), (max-width: 900px), (max-height: 500px) and (pointer: coarse)";

export const isMotionDisabled = () =>
  window.matchMedia(MOTION_DISABLED_QUERY).matches;

function subscribe(onChange: () => void) {
  const query = window.matchMedia(MOTION_DISABLED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function useMotionDisabled() {
  return useSyncExternalStore(subscribe, isMotionDisabled, () => false);
}
