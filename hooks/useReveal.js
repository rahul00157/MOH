import { useEffect, useRef, useCallback } from "react";

/**
 * Scroll-reveal: adds the `in` class to registered elements when they enter the viewport.
 *
 * Options (defaults match most pages; a few pages use a slightly different threshold):
 *   threshold  - IntersectionObserver threshold (default 0.08)
 *   rootMargin - IntersectionObserver rootMargin (default "0px 0px -40px 0px")
 *
 * Returns `reveal`, a ref callback: `<div className="rv" ref={reveal} />`.
 */
export default function useReveal({ threshold = 0.08, rootMargin = "0px 0px -40px 0px" } = {}) {
  const revealEls = useRef([]);

  /** Observes registered elements and adds the `.in` class when they enter the viewport. */
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); }),
      { threshold, rootMargin }
    );
    revealEls.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  /** Ref callback — registers an element for scroll-reveal observation. */
  const reveal = useCallback(el => {
    if (el && !revealEls.current.includes(el)) revealEls.current.push(el);
  }, []);

  return reveal;
}
