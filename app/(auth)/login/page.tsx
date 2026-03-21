"use client";

import Link from "next/link";
import { useState } from "react";

function TempleLampLogo() {
  return (
    <svg
      width="40"
      height="48"
      viewBox="0 0 40 48"
      className="text-orange-600 fill-current"
      aria-label="Templo logo"
    >
      {/* Oil lamp / diya shape */}
      <path d="M20 0C20 0 8 12 8 24a12 12 0 0024 0C32 12 20 0 20 0z" opacity="0.15" />
      <path d="M20 4C20 4 11 14 11 24a9 9 0 0018 0C29 14 20 4 20 4z" />
      <path d="M17 22 Q20 16 23 22 Q20 28 17 22Z" fill="white" opacity="0.8" />
    </svg>
  );
}

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: wire up Supabase auth
  }

  return (
    <div className="flex min-h-screen">
      {/* Left panel — decorative (desktop only) */}
      <div className="hidden lg:flex lg:w-1/2 flex-col items-center justify-center bg-gradient-to-br from-orange-600 to-amber-500 px-12 text-white relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg viewBox="0 0 400 600" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            {[50,150,250,350].map((cx) =>
              [80,200,320,440,560].map((cy) => (
                <g key={`${cx}-${cy}`}>
                  <circle cx={cx} cy={cy} r="30" fill="none" stroke="white" strokeWidth="0.75" />
                  <circle cx={cx} cy={cy} r="18" fill="none" stroke="white" strokeWidth="0.5" />
                  <circle cx={cx} cy={cy} r="6" fill="white" opacity="0.3" />
                </g>
              ))
            )}
          </svg>
        </div>
        {/* Gopuram silhouette */}
        <div className="relative mb-8 opacity-30">
          <svg viewBox="0 0 160 200" className="w-40 h-40" fill="white">
            <rect x="40" y="175" width="80" height="20" rx="1" />
            <rect x="50" y="153" width="60" height="24" rx="1" />
            <rect x="58" y="132" width="44" height="23" rx="1" />
            <rect x="64" y="112" width="32" height="22" rx="1" />
            <rect x="69" y="95" width="22" height="19" rx="1" />
            <rect x="73" y="80" width="14" height="17" rx="1" />
            <path d="M77 80 L80 58 L83 80Z" />
            <circle cx="80" cy="56" r="4" />
            <rect x="66" y="158" width="28" height="17" rx="2" />
            <path d="M66 158 Q80 148 94 158" />
          </svg>
        </div>
        <blockquote className="relative max-w-xs text-center">
          <p className="font-heading text-2xl font-bold leading-tight">
            Every family has a sacred home.
          </p>
          <p className="mt-3 text-sm text-orange-100 leading-relaxed">
            Sign in to discover yours and preserve your ancestral connection for
            generations to come.
          </p>
        </blockquote>
        <div className="mt-8 flex items-center gap-2 text-sm text-orange-200">
          <span>25+ verified temples</span>
          <span className="text-orange-300">·</span>
          <span>Tamil Nadu & beyond</span>
        </div>
      </div>

      {/* Right panel — login form */}
      <div className="flex w-full flex-col items-center justify-center px-4 py-12 lg:w-1/2 bg-white">
        <div className="w-full max-w-sm">
          {/* Logo */}
          <div className="mb-8 text-center lg:text-left">
            <Link href="/" className="inline-flex items-center gap-2">
              <TempleLampLogo />
              <span className="font-heading text-2xl font-bold text-stone-900">
                Templo
              </span>
            </Link>
            <h1 className="mt-5 font-heading text-2xl font-bold text-stone-900">
              Welcome back
            </h1>
            <p className="mt-1 text-sm text-stone-500">
              Sign in to your account to continue your journey
            </p>
          </div>

          {/* Google OAuth button */}
          <button
            type="button"
            className="flex w-full items-center justify-center gap-3 rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm font-medium text-stone-700 shadow-sm hover:bg-stone-50 hover:border-stone-300 active:scale-[0.99] transition-all"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" fill="#34A853"/>
              <path d="M3.964 10.707c-.18-.54-.282-1.117-.282-1.707s.102-1.167.282-1.707V4.961H.957C.347 6.173 0 7.548 0 9s.348 2.827.957 4.039l3.007-2.332z" fill="#FBBC05"/>
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.961L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          {/* Divider */}
          <div className="relative my-5 flex items-center">
            <div className="flex-1 h-px bg-stone-100" />
            <span className="px-3 text-xs text-stone-400">or sign in with email</span>
            <div className="flex-1 h-px bg-stone-100" />
          </div>

          {/* Email + password form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-medium text-stone-600"
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-100 transition-all"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-xs font-medium text-stone-600"
                >
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-orange-600 hover:text-orange-700 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 pr-11 text-sm text-stone-900 placeholder:text-stone-400 focus:border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-100 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-orange-600 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-700 active:scale-[0.99] transition-all"
            >
              Sign in
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-stone-500">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-orange-600 hover:text-orange-700 transition-colors"
            >
              Create one free
            </Link>
          </p>

          <p className="mt-8 text-center text-xs text-stone-400">
            By signing in, you agree to our{" "}
            <span className="underline cursor-pointer hover:text-stone-600">
              Terms of Service
            </span>{" "}
            and{" "}
            <span className="underline cursor-pointer hover:text-stone-600">
              Privacy Policy
            </span>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
