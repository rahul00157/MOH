import { useState, useEffect } from "react";

/**
 * Whether to mount the 3D hero scene: only on wide screens (min-width 768px) with
 * reduced motion off, and only after first paint (requestIdleCallback, with a
 * setTimeout fallback for browsers without it).
 *
 * Returns a boolean; pages render `<HeroScene />` (loaded via next/dynamic) when true.
 * The screen size and motion preference are checked once, on mount.
 */
export default function useDesktop3D() {
  const [show3D, setShow3D] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const run = () => setShow3D(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(run, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(run, 200);
    return () => clearTimeout(id);
  }, []);

  return show3D;
}
