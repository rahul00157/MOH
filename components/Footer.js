/**
 * Site footer, identical on every page except two things:
 *   letsTalk  show the "Let's Talk" link in the nav (homepage only)   (false)
 *   current   "privacy" | "refund": the page the footer is on, so it
 *             doesn't link to itself in the policy links
 *
 * Required: `onEnter`, `onLeave` (cursor hover handlers from useCursor) and
 * `reveal` (ref callback from useReveal). Styles live in styles/globals.css (`.foot*`).
 */
const NAV_ITEMS = [
  { label: "Home",       href: "/" },
  { label: "About Us",   href: "/about" },
  { label: "What We Do", href: "/services" },
  { label: "Work",       href: "/work" },
  { label: "Contact",    href: "/contact" },
];

const POLICY_LINKS = [
  { label: "Privacy Policy", href: "/privacy", key: "privacy" },
  { label: "Refund Policy",  href: "/refund",  key: "refund" },
];

export default function Footer({ onEnter, onLeave, reveal, letsTalk = false, current }) {
  const links = letsTalk ? [...NAV_ITEMS, { label: "Let's Talk", href: "/contact" }] : NAV_ITEMS;
  const policyLinks = POLICY_LINKS.filter(l => l.key !== current);

  return (
    <footer className="foot">
      <div className="foot-top">
        <div className="foot-brand rv" ref={reveal}>
          <div className="foot-the">the</div>
          <div className="foot-moh">
            <span style={{ animation: "mohFooterGlow 3s ease-in-out infinite" }}>MOH</span>
          </div>
          <div className="foot-line">Media &amp; Growth Company</div>
          <div style={{ fontFamily:"var(--sans)", fontSize:"13px", letterSpacing:".3em", color:"#e6e6ee", textTransform:"uppercase", marginTop:"6px", fontWeight:500 }}>India · USA · Canada · UAE</div>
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
        {policyLinks.map(l => (
          <a key={l.href} href={l.href} style={{ fontSize:"10px", color:"#e6e6ee", textDecoration:"none", letterSpacing:".2em", marginLeft:"24px" }} onMouseEnter={onEnter} onMouseLeave={onLeave}>{l.label}</a>
        ))}
        <div className="foot-social">
          <a href="https://www.linkedin.com/company/the-moh-media" target="_blank" rel="noopener noreferrer" onMouseEnter={onEnter} onMouseLeave={onLeave}>LinkedIn</a>
          <a href="https://www.instagram.com/themohmedia/" target="_blank" rel="noopener noreferrer" onMouseEnter={onEnter} onMouseLeave={onLeave}>Instagram</a>
          <a href="https://x.com/themohmedia" target="_blank" rel="noopener noreferrer" onMouseEnter={onEnter} onMouseLeave={onLeave}>X (Twitter)</a>
        </div>
      </div>
    </footer>
  );
}
