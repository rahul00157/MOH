import Head from "next/head";
import { useState } from "react";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  }

  return (
    <>
      <Head>
        <title>Login — the MOH</title>
        <meta name="description" content="Sign in to the MOH" />
      </Head>

      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body { font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif; }

        .login-wrapper {
          display: flex;
          min-height: 100vh;
          width: 100%;
        }

        /* ── LEFT PANEL ── */
        .login-left {
          flex: 1;
          background: linear-gradient(145deg, #4f2d8a 0%, #6c3fc7 45%, #8b5cf6 100%);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          padding: 64px 72px;
          position: relative;
          overflow: hidden;
        }

        .login-left::before {
          content: '';
          position: absolute;
          top: -160px;
          right: -160px;
          width: 480px;
          height: 480px;
          border-radius: 50%;
          background: rgba(255,255,255,0.06);
          pointer-events: none;
        }

        .login-left::after {
          content: '';
          position: absolute;
          bottom: -120px;
          left: -80px;
          width: 360px;
          height: 360px;
          border-radius: 50%;
          background: rgba(255,255,255,0.04);
          pointer-events: none;
        }

        .login-logo {
          font-size: 22px;
          font-weight: 800;
          letter-spacing: 0.12em;
          color: #fff;
          text-transform: uppercase;
          margin-bottom: 72px;
          position: relative;
          z-index: 1;
        }

        .login-tagline {
          position: relative;
          z-index: 1;
        }

        .login-tagline h1 {
          font-size: clamp(32px, 3.2vw, 52px);
          font-weight: 800;
          line-height: 1.15;
          color: #fff;
          letter-spacing: -0.02em;
          margin-bottom: 20px;
        }

        .login-tagline h1 span {
          color: #d4b6ff;
        }

        .login-tagline p {
          font-size: 16px;
          color: rgba(255,255,255,0.72);
          line-height: 1.65;
          max-width: 380px;
          font-weight: 400;
        }

        .login-dots {
          display: flex;
          gap: 8px;
          margin-top: 48px;
          position: relative;
          z-index: 1;
        }

        .login-dots span {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(255,255,255,0.35);
        }

        .login-dots span:first-child {
          background: #fff;
          width: 24px;
          border-radius: 4px;
        }

        /* ── RIGHT PANEL ── */
        .login-right {
          flex: 0 0 480px;
          background: #fff;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 64px 56px;
        }

        .login-form-header {
          margin-bottom: 40px;
        }

        .login-form-header h2 {
          font-size: 28px;
          font-weight: 700;
          color: #111;
          letter-spacing: -0.02em;
          margin-bottom: 8px;
        }

        .login-form-header p {
          font-size: 14px;
          color: #888;
        }

        .login-form-header p a {
          color: #6c3fc7;
          text-decoration: none;
          font-weight: 500;
        }

        .login-form-header p a:hover {
          text-decoration: underline;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 20px;
        }

        .form-group label {
          font-size: 13px;
          font-weight: 600;
          color: #333;
          letter-spacing: 0.01em;
        }

        .form-group input {
          height: 48px;
          border: 1.5px solid #e5e5e5;
          border-radius: 10px;
          padding: 0 16px;
          font-size: 15px;
          color: #111;
          outline: none;
          transition: border-color 0.18s, box-shadow 0.18s;
          background: #fafafa;
          font-family: inherit;
        }

        .form-group input:focus {
          border-color: #6c3fc7;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(108,63,199,0.12);
        }

        .form-group input::placeholder {
          color: #bbb;
        }

        .forgot-link {
          display: block;
          text-align: right;
          font-size: 13px;
          color: #6c3fc7;
          text-decoration: none;
          font-weight: 500;
          margin-top: -10px;
          margin-bottom: 28px;
        }

        .forgot-link:hover {
          text-decoration: underline;
        }

        .login-btn {
          width: 100%;
          height: 50px;
          background: linear-gradient(135deg, #6c3fc7, #8b5cf6);
          color: #fff;
          border: none;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 0.02em;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.15s;
          font-family: inherit;
        }

        .login-btn:hover:not(:disabled) {
          opacity: 0.9;
          transform: translateY(-1px);
        }

        .login-btn:active:not(:disabled) {
          transform: translateY(0);
        }

        .login-btn:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 28px 0;
          color: #ccc;
          font-size: 13px;
        }

        .divider::before,
        .divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: #e8e8e8;
        }

        .google-btn {
          width: 100%;
          height: 48px;
          background: #fff;
          border: 1.5px solid #e5e5e5;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          color: #333;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: background 0.18s, border-color 0.18s;
          font-family: inherit;
        }

        .google-btn:hover {
          background: #f7f7f7;
          border-color: #ccc;
        }

        .google-icon {
          width: 18px;
          height: 18px;
          flex-shrink: 0;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .login-wrapper { flex-direction: column; }
          .login-left { padding: 48px 32px; flex: none; min-height: 280px; }
          .login-right { flex: none; padding: 48px 32px; }
          .login-logo { margin-bottom: 40px; }
        }

        @media (max-width: 480px) {
          .login-left { padding: 40px 24px; }
          .login-right { padding: 40px 24px; }
          .login-right { flex: 0 0 auto; }
        }
      `}</style>

      <div className="login-wrapper">
        {/* LEFT — purple panel */}
        <div className="login-left">
          <div className="login-logo">the MOH</div>

          <div className="login-tagline">
            <h1>
              Where brands <span>grow bold.</span>
            </h1>
            <p>
              India's premium media and growth agency — strategy, content, and
              performance engineered for impact.
            </p>
          </div>

          <div className="login-dots">
            <span />
            <span />
            <span />
          </div>
        </div>

        {/* RIGHT — white form panel */}
        <div className="login-right">
          <div className="login-form-header">
            <h2>Welcome back</h2>
            <p>
              Don&apos;t have an account?{" "}
              <a href="/contact">Get in touch</a>
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                autoComplete="current-password"
              />
            </div>

            <a href="#" className="forgot-link">Forgot password?</a>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <div className="divider">or</div>

          <button type="button" className="google-btn">
            <svg className="google-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>
        </div>
      </div>
    </>
  );
}
