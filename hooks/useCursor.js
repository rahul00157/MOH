import { useState, useEffect, useRef, useCallback } from "react";

/**
 * Custom dual-layer cursor state (dot snaps instantly, ring lerps via RAF).
 *
 * Returns the positions to render `#cur-dot` / `#cur-ring` at, the `expand` flag
 * (toggled by `onEnter` / `onLeave` on interactive elements), and the two handlers.
 */
export default function useCursor() {
  const [dot, setDot]       = useState({ x: -100, y: -100 });
  const [ring, setRing]     = useState({ x: -100, y: -100 });
  const [expand, setExpand] = useState(false);
  const ringTarget          = useRef({ x: -100, y: -100 });
  const rafId               = useRef(null);

  /** Tracks mouse position for the dot cursor and lerps the ring cursor via RAF. */
  useEffect(() => {
    const onMove = (e) => {
      setDot({ x: e.clientX, y: e.clientY });
      ringTarget.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMove);
    const lerp = () => {
      setRing(prev => ({
        x: prev.x + (ringTarget.current.x - prev.x) * 0.11,
        y: prev.y + (ringTarget.current.y - prev.y) * 0.11,
      }));
      rafId.current = requestAnimationFrame(lerp);
    };
    rafId.current = requestAnimationFrame(lerp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  const onEnter = useCallback(() => setExpand(true), []);
  const onLeave = useCallback(() => setExpand(false), []);

  return { dot, ring, expand, onEnter, onLeave };
}
