'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../lib/supabase';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
    } else {
      router.push('/dashboard');
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* ── LEFT PANEL ── */}
      <div className="flex-1 bg-gradient-to-br from-purple-950 via-purple-800 to-violet-700 flex flex-col justify-between p-12 text-white">
        {/* Logo */}
        <div className="text-lg font-bold tracking-widest uppercase">
          MOH Pulse
        </div>

        {/* Tagline block */}
        <div className="space-y-6 max-w-sm">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight">
            Your marketing clarity<br />starts here.
          </h1>
          <p className="text-purple-200 text-base leading-relaxed">
            One dashboard. All your<br />
            ad data. Weekly briefs that<br />
            actually make sense.
          </p>
          <ul className="space-y-3 text-white text-sm font-medium">
            <li className="flex items-center gap-3">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-purple-500 text-white text-xs font-bold">✓</span>
              Meta Ads
            </li>
            <li className="flex items-center gap-3">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-purple-500 text-white text-xs font-bold">✓</span>
              Google Ads
            </li>
            <li className="flex items-center gap-3">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-purple-500 text-white text-xs font-bold">✓</span>
              AI-powered weekly briefs
            </li>
          </ul>
        </div>

        {/* Copyright */}
        <div className="text-purple-300 text-xs">© 2025 MOH Pulse</div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div className="w-full max-w-md bg-white flex flex-col justify-center px-12 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-1">Welcome back</h2>
        <p className="text-gray-500 text-sm mb-8">Sign in to your account to continue</p>

        {error && (
          <div className="mb-5 px-4 py-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              autoComplete="email"
              className="w-full h-12 border border-gray-200 rounded-xl px-4 text-sm bg-gray-50 text-gray-900 placeholder-gray-400 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 focus:bg-white transition"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <a
                href="/forgot-password"
                className="text-xs text-purple-600 hover:text-purple-700 hover:underline transition"
              >
                Forgot password?
              </a>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              autoComplete="current-password"
              className="w-full h-12 border border-gray-200 rounded-xl px-4 text-sm bg-gray-50 text-gray-900 placeholder-gray-400 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 focus:bg-white transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-purple-600 hover:bg-purple-700 active:bg-purple-800 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-xl transition"
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Don&apos;t have an account?{' '}
          <a
            href="/signup"
            className="text-purple-600 font-medium hover:text-purple-700 hover:underline transition"
          >
            Sign up free
          </a>
        </p>
      </div>
    </div>
  );
}
