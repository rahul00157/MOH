/**
 * Site footer. Defaults reproduce the homepage footer; other pages pass props for
 * the places where their footer differs. Styles live in styles/globals.css (`.foot*`).
 *
 * Required: `onEnter`, `onLeave` (cursor hover handlers from useCursor) and
 * `reveal` (ref callback from useReveal).
 *
 * Optional (default = homepage):
 *   glowMoh       wrap "MOH" in the glowing animation span          (false)
 *   tagline       text under the logo                               ("Media & Growth Company")
 *   showLocations show the "India · USA · Canada · UAE" line        (true)
 *   locationColor colour of that line                               ("#e6e6ee")
 *   navItems      footer nav links                                  (Home, About Us, What We Do, Work, Contact)
 *   letsTalk      append a "Let's Talk" link to the nav             (true)
 *   policyLinks   small links next to the copyright: [{ label, href, color }]
 *                                                                   (Privacy Policy + Refund Policy)
 *   xLabel        label of the X / Twitter link                     ("X (Twitter)")
 */
const NAV_ITEMS = [
  { label: "Home",       href: "/" },
  { label: "About Us",   href: "/about" },
  { label: "What We Do", href: "/services" },
  { label: "Work",       href: "/work" },
  { label: "Contact",    href: "/contact" },
];

const POLICY_LINKS = [
  { label: "Privacy Policy", href: "/privacy", color: "#e6e6ee" },
  { label: "Refund Policy",  href: "/refund",  color: "#e6e6ee" },
];

export default function Footer({
  onEnter,
  onLeave,
  reveal,
  glowMoh = false,
  tagline = "Media & Growth Company",
  showLocations = true,
  locationColor = "#e6e6ee",
  navItems = NAV_ITEMS,
  letsTalk = true,
  policyLinks = POLICY_LINKS,
  xLabel = "X (Twitter)",
}) {
  const links = letsTalk ? [...navItems, { label: "Let's Talk", href: "/contact" }] : navItems;

  return (
    <footer className="foot">
      <div className="foot-top">
        <div className="foot-brand rv" ref={reveal}>
          <div className="foot-the">the</div>
          <div className="foot-moh">
            {glowMoh ? <span style={{ animation: "mohFooterGlow 3s ease-in-out infinite" }}>MOH</span> : "MOH"}
          </div>
          <div className="foot-line">{tagline}</div>
          {showLocations && (
            <div style={{ fontFamily:"var(--sans)", fontSize:"13px", letterSpacing:".3em", color:locationColor, textTransform:"uppercase", marginTop:"6px", fontWeight:500 }}>India · USA · Canada · UAE</div>
          )}
        </div>
        <div className="foot-divider" />
        <ul className="foot-nav rv rv-d1" ref={reveal}>
          {links.map(n => (
            <li key={n.label}>
              <a href={n.href} onMouseEnter={onEnter} onMouseLeave={onLeave}>{n.label}</a>
            </li>
          ))}
        </ul>
      </div>

      <div className="foot-bottom rv" ref={reveal}>
        <span className="foot-copy">© 2025 the MOH. All rights reserved.</span>
        {policyLinks.map(p => (
          <a key={p.href} href={p.href} style={{ fontSize:"10px", color:p.color, textDecoration:"none", letterSpacing:".2em", marginLeft:"24px" }} onMouseEnter={onEnter} onMouseLeave={onLeave}>{p.label}</a>
        ))}
        <div className="foot-social">
          <a href="https://www.linkedin.com/company/the-moh-media" target="_blank" rel="noopener noreferrer" onMouseEnter={onEnter} onMouseLeave={onLeave}>LinkedIn</a>
          <a href="https://www.instagram.com/themohmedia/" target="_blank" rel="noopener noreferrer" onMouseEnter={onEnter} onMouseLeave={onLeave}>Instagram</a>
          <a href="https://x.com/themohmedia" target="_blank" rel="noopener noreferrer" onMouseEnter={onEnter} onMouseLeave={onLeave}>{xLabel}</a>
        </div>
      </div>
    </footer>
  );
}
