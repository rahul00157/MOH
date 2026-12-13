import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useCursor from "../hooks/useCursor";
import useReveal from "../hooks/useReveal";

const G = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,700;0,900;1,400;1,700&family=DM+Sans:wght@200;300;400;500&family=DM+Serif+Display:ital@0;1&display=swap');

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

/* ── MOBILE ── */
/* ── FOOTER (this page: plain footer, no overlay; greyer text) ── */
.foot { background: none; position: static; }
.foot-brand .foot-line { color: var(--fog); }
.foot-copy { color: #888888; }
.foot-nav a { color: #d8d8d8; }
.foot-social a { color: #cccccc; }

@media(max-width:960px) {
  .refund-hero { padding:0 28px; }
  .refund-content { padding:0 28px; }
  .refund-content-wrap { padding:60px 0; }
          }
`;

export default function RefundPage() {
  const { dot, ring, expand, onEnter, onLeave } = useCursor();
  const reveal = useReveal();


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
      <Footer onEnter={onEnter} onLeave={onLeave} reveal={reveal} glowMoh locationColor="#aaaaaa" letsTalk={false} policyLinks={[{ label: "Privacy Policy", href: "/privacy", color: "#555555" }]} xLabel="X" />
    </>
  );
}
