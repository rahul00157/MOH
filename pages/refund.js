import { useState, useEffect, useRef, useCallback } from "react";
import Navbar from "../components/Navbar";

const G = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,700;0,900;1,400;1,700&family=DM+Sans:wght@200;300;400;500&family=DM+Serif+Display:ital@0;1&display=swap');

*, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }

:root {
  --ink:       #030303;
  --deep:      #090909;
  --void:      #060606;
  --coal:      #111;
  --soot:      #161616;
  --ash:       #1e1e1e;
  --smoke:     #2a2a2a;
  --slate:     #383838;
  --fog:       #555;
  --mist:      #777;
  --haze:      #999;
  --silver:    #bbb;
  --pearl:     #d8d8d8;
  --ivory:     #ededed;
  --snow:      #f5f5f5;
  --white:     #ffffff;
  --gold:      #b8a07a;
  --gold-dim:  #7d6c52;
  --gold-pale: #e8d9be;

  --serif:  'Playfair Display', 'Georgia', serif;
  --serif2: 'DM Serif Display', 'Georgia', serif;
  --sans:   'DM Sans', 'Helvetica Neue', sans-serif;

  --ease-luxury: cubic-bezier(0.19, 1, 0.22, 1);
}

html { background: var(--ink); color: var(--pearl); overflow-x: hidden; scroll-behavior: smooth; }
body { background: var(--ink); font-family: var(--sans); font-weight: 300; cursor: none; }

::selection { background: var(--gold-dim); color: var(--white); }

/* ── CURSOR ── */
#cur-dot {
  position: fixed; width: 7px; height: 7px;
  background: var(--white); border-radius: 50%;
  pointer-events: none; z-index: 9999;
  transform: translate(-50%,-50%);
  mix-blend-mode: difference;
  transition: width .25s, height .25s, background .25s;
}
#cur-dot.big { width: 14px; height: 14px; }
#cur-ring {
  position: fixed; width: 38px; height: 38px;
  border: 1px solid rgba(255,255,255,.22);
  border-radius: 50%; pointer-events: none; z-index: 9998;
  transform: translate(-50%,-50%);
  transition: width .4s var(--ease-luxury), height .4s var(--ease-luxury), border-color .4s;
}
#cur-ring.expand { width: 70px; height: 70px; border-color: rgba(184,160,122,.45); }

/* ── NOISE GRAIN ── */
.grain {
  position: fixed; inset: 0; pointer-events: none; z-index: 2;
  opacity: .032;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 200px 200px;
}

/* ── HERO ── */
.refund-hero {
  min-height: 50vh;
  display: flex; flex-direction: column; justify-content: center;
  padding: 0 64px 40px;
  position: relative; overflow: hidden;
}
.refund-hero-bg {
  position: absolute; inset: 0; z-index: 0;
  background-image:
    linear-gradient(rgba(255,255,255,.018) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.018) 1px, transparent 1px);
  background-size: 88px 88px;
}
.refund-hero-vignette {
  position: absolute; inset: 0; z-index: 1;
  background:
    radial-gradient(ellipse 70% 70% at 20% 50%, rgba(184,160,122,.04) 0%, transparent 65%),
    linear-gradient(to bottom, rgba(3,3,3,.6) 0%, transparent 40%, rgba(3,3,3,.8) 100%);
}
.refund-hero-inner {
  position: relative; z-index: 3;
  max-width: 1200px;
}
.refund-hero-label {
  font-family: var(--sans); font-size: 10px; font-weight: 300;
  letter-spacing: .5em; text-transform: uppercase; color: var(--gold);
  display: flex; align-items: center; gap: 16px;
  margin-bottom: 48px;
  opacity: 0; animation: fadeUp .9s var(--ease-luxury) .4s forwards;
}
.refund-hero-label::before { content:''; display:block; width:28px; height:1px; background:var(--gold); }
.refund-hero-title {
  font-family: var(--serif); font-weight: 900;
  font-size: clamp(52px, 8vw, 140px);
  line-height: .92; letter-spacing: -.03em; color: var(--white);
  margin-bottom: 40px;
  opacity: 0; animation: fadeUp 1.2s var(--ease-luxury) .7s forwards;
}
.refund-hero-sub {
  font-family: var(--sans); font-size: clamp(13px, 1.4vw, 18px);
  font-weight: 300; letter-spacing: .15em; text-transform: uppercase;
  color: var(--haze); line-height: 1.6;
  opacity: 0; animation: fadeUp 1s var(--ease-luxury) 1.1s forwards;
}

@keyframes fadeUp { from{ opacity:0; transform:translateY(32px) } to{ opacity:1; transform:translateY(0) } }

/* ── REVEAL ── */
.rv { opacity:0; transform:translateY(48px); transition:opacity 1.1s var(--ease-luxury), transform 1.1s var(--ease-luxury); }
.rv.in { opacity:1; transform:translateY(0); }
.rv-d1 { transition-delay:.1s }
.rv-d2 { transition-delay:.22s }
.rv-d3 { transition-delay:.36s }

/* ── REFUND CONTENT ── */
.refund-content-wrap {
  background: #f5f5f5;
  padding: 80px 0;
}
.refund-content {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 64px;
  color: #111111;
}
.refund-content h2 {
  font-family: var(--serif); font-weight: 700;
  font-size: clamp(22px, 2.4vw, 32px);
  letter-spacing: -.01em; line-height: 1.2;
  color: #111111;
  margin-top: 56px; margin-bottom: 20px;
}
.refund-content h2:first-child { margin-top: 0; }
.refund-content p {
  font-family: var(--sans); font-size: clamp(14px, 1.4vw, 17px);
  font-weight: 300; line-height: 1.85; color: #333333;
  margin-bottom: 16px;
}
.refund-content a {
  color: #7d6c52; text-decoration: underline;
  text-underline-offset: 3px;
  transition: color .25s;
}
.refund-content a:hover { color: #111111; }
.refund-divider {
  border: none; border-top: 1px solid #dddddd;
  margin: 48px 0;
}

/* ── FOOTER ── */
.foot {
  border-top: 1px solid var(--ash);
  padding: 100px 64px 60px;
  display: flex; flex-direction: column; gap: 80px;
}
.foot-top {
  display: grid; grid-template-columns: 1fr auto 1fr;
  align-items: start; gap: 80px;
}
.foot-brand .foot-the {
  font-family: var(--sans); font-size: 9px; font-weight: 300;
  letter-spacing: .55em; text-transform: uppercase; color: var(--gold);
  margin-bottom: 4px;
}
.foot-brand .foot-moh {
  font-family: var(--serif); font-size: 56px; font-weight: 900;
  letter-spacing: .1em; text-transform: uppercase; color: var(--white);
  line-height: 1;
}
.foot-brand .foot-line {
  font-family: var(--sans); font-size: 10px; font-weight: 300;
  letter-spacing: .28em; text-transform: uppercase; color: var(--fog);
  margin-top: 16px;
}
.foot-divider { width: 1px; background: var(--ash); align-self: stretch; }
.foot-nav { display: flex; flex-direction: column; gap: 18px; list-style: none; align-items: center; }
.foot-nav a {
  font-family: var(--sans); font-size: 12px; font-weight: 600;
  letter-spacing: 0.2em; text-transform: uppercase; color: #d8d8d8;
  text-decoration: none; transition: color .3s;
}
.foot-nav a:hover { color: var(--white); }
.foot-bottom {
  display: flex; align-items: center; justify-content: space-between;
  padding-top: 48px; border-top: 1px solid var(--ash);
  gap: 24px; flex-wrap: wrap;
}
.foot-copy {
  font-family: var(--sans); font-size: 10px; font-weight: 300;
  letter-spacing: .2em; color: #888888;
}
.foot-social { display: flex; gap: 36px; }
.foot-social a {
  font-family: var(--sans); font-size: 12px; font-weight: 500;
  letter-spacing: 0.2em; text-transform: uppercase; color: #cccccc;
  text-decoration: none; transition: color .3s;
}
.foot-social a:hover { color: #ffffff; }
@keyframes mohFooterGlow {
  0%,100%{ color:#ffffff; text-shadow:none; }
  50%{ color:#e8d9be; text-shadow: 0 0 40px rgba(184,160,122,0.4), 0 0 80px rgba(184,160,122,0.2); }
}

/* ── MOBILE ── */
@media(max-width:960px) {
  .refund-hero { padding:0 28px; }
  .refund-content { padding:0 28px; }
  .refund-content-wrap { padding:60px 0; }
  .foot { padding:80px 28px 48px; }
  .foot-top { grid-template-columns:1fr; }
  .foot-divider { display:none; }
  .foot-nav { align-items:flex-start; }
  .foot-bottom { flex-direction:column; align-items:flex-start; }
}
`;

export default function RefundPage() {
  const [dot, setDot]       = useState({ x: -100, y: -100 });
  const [ring, setRing]     = useState({ x: -100, y: -100 });
  const [expand, setExpand] = useState(false);
  const ringTarget          = useRef({ x: -100, y: -100 });
  const rafId               = useRef(null);
  const revealEls           = useRef([]);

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

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); }),
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const reveal = useCallback(el => {
    if (el && !revealEls.current.includes(el)) revealEls.current.push(el);
  }, []);

  const onEnter = () => setExpand(true);
  const onLeave = () => setExpand(false);

  return (
    <>
      <style>{G}</style>

      {/* Cursor */}
      <div id="cur-dot" className={expand ? "big" : ""} style={{ left: dot.x, top: dot.y }} />
      <div id="cur-ring" className={expand ? "expand" : ""} style={{ left: ring.x, top: ring.y }} />
      <div className="grain" aria-hidden="true" />

      {/* ──────── NAVBAR ──────── */}
      <Navbar onEnter={onEnter} onLeave={onLeave} activePage="Refund" />

      {/* ──────── HERO ──────── */}
      <section className="refund-hero">
        <div className="refund-hero-bg" aria-hidden="true" />
        <div className="refund-hero-vignette" aria-hidden="true" />
        <div className="refund-hero-inner">
          <div className="refund-hero-label">Legal</div>
          <h1 className="refund-hero-title">Refund Policy</h1>
          <p className="refund-hero-sub">Last updated May 26, 2026</p>
        </div>
      </section>

      {/* ──────── CONTENT ──────── */}
      <div className="refund-content-wrap">
        <div className="refund-content rv" ref={reveal}>

          <h2>Service Based Policy</h2>
          <p>
            As a service-based company the MOH does not offer refunds on completed work or active
            retainer periods.
          </p>

          <hr className="refund-divider" />

          <h2>Work Not Started</h2>
          <p>
            If work has not started you are eligible for a full refund within 48 hours of payment.
          </p>

          <hr className="refund-divider" />

          <h2>Work In Progress</h2>
          <p>
            If work is in progress we will provide a pro-rata refund based on work completed up to
            that point.
          </p>

          <hr className="refund-divider" />

          <h2>Deliverables Not Met</h2>
          <p>
            If we fail to deliver agreed deliverables we will redo the work at no additional cost or
            provide a partial refund.
          </p>

          <hr className="refund-divider" />

          <h2>Retainer Cancellation</h2>
          <p>
            Monthly retainers require 30 days written notice to cancel. No refund will be issued for
            the current active month.
          </p>

          <hr className="refund-divider" />

          <h2>Contact For Disputes</h2>
          <p>
            For any refund requests or disputes email{" "}
            <a href="mailto:rahul@themohmedia.com" onMouseEnter={onEnter} onMouseLeave={onLeave}>rahul@themohmedia.com</a>
            {" "}and we will respond within 48 hours.
          </p>

        </div>
      </div>

      {/* ──────── FOOTER ──────── */}
      <footer className="foot">
        <div className="foot-top">
          <div className="foot-brand rv" ref={reveal}>
            <div className="foot-the">the</div>
            <div className="foot-moh"><span style={{ animation: "mohFooterGlow 3s ease-in-out infinite" }}>MOH</span></div>
            <div className="foot-line">Media &amp; Growth Company</div>
            <div style={{ fontFamily:"var(--sans)", fontSize:"13px", letterSpacing:".3em", color:"#aaaaaa", textTransform:"uppercase", marginTop:"6px", fontWeight:500 }}>India · USA · Canada · UAE</div>
          </div>
          <div className="foot-divider" />
          <ul className="foot-nav rv rv-d1" ref={reveal}>
            {[
              { label: "Home",       href: "/" },
              { label: "About Us",   href: "/about" },
              { label: "What We Do", href: "/services" },
              { label: "Work",       href: "/work" },
              { label: "Contact",    href: "/contact" },
            ].map(({ label, href }) => (
              <li key={label}>
                <a href={href} onMouseEnter={onEnter} onMouseLeave={onLeave}>{label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="foot-bottom rv" ref={reveal}>
          <span className="foot-copy">© 2025 the MOH. All rights reserved.</span>
          <a href="/privacy" style={{ fontSize:"10px", color:"#555555", textDecoration:"none", letterSpacing:".2em", marginLeft:"24px" }} onMouseEnter={onEnter} onMouseLeave={onLeave}>Privacy Policy</a>
          <div className="foot-social">
            <a href="https://www.linkedin.com/company/the-moh-media" target="_blank" rel="noopener noreferrer" onMouseEnter={onEnter} onMouseLeave={onLeave}>LinkedIn</a>
            <a href="https://www.instagram.com/themohmedia/" target="_blank" rel="noopener noreferrer" onMouseEnter={onEnter} onMouseLeave={onLeave}>Instagram</a>
            <a href="https://x.com/themohmedia" target="_blank" rel="noopener noreferrer" onMouseEnter={onEnter} onMouseLeave={onLeave}>X</a>
          </div>
        </div>
      </footer>
    </>
  );
}
