/**
 * Fixed full-viewport sky: vertical gradient + bottom "sun" glow + dark overlay.
 * Sits behind the whole page (z-index 0); sections above it need `position: relative`.
 *
 * Gradient stops (top → bottom): top 0%, mid 40%, low 65%, horizon 85% (optional), bottom 100%.
 * `glow` is a full CSS colour (include alpha), e.g. "rgba(255,170,80,0.15)".
 */
export default function Sky({
  top,
  mid,
  low,
  horizon,
  bottom,
  glow,
  overlay = "rgba(6,8,25,0.35)",
}) {
  const stops = [
    `${top} 0%`,
    `${mid} 40%`,
    `${low} 65%`,
    horizon ? `${horizon} 85%` : null,
    `${bottom} 100%`,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        background: [
          `linear-gradient(${overlay}, ${overlay})`,
          `radial-gradient(ellipse 90% 55% at 50% 100%, ${glow} 0%, transparent 100%)`,
          `linear-gradient(to bottom, ${stops})`,
        ].join(", "),
      }}
    />
  );
}
