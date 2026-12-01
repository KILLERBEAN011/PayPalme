"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { apiRequest } from "@/lib/api";

const inputClass =
  "h-12 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-500 hover:border-slate-400 focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordHelp, setShowPasswordHelp] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      router.replace("/");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not Log In");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col bg-[#f3f6fa] sm:items-center sm:justify-center sm:px-6 sm:py-10">
      <section className="flex min-h-screen w-full flex-1 flex-col bg-white px-6 pb-6 pt-8 sm:min-h-[640px] sm:max-w-[400px] sm:flex-none sm:rounded-2xl sm:border sm:border-slate-200 sm:px-10 sm:pt-8 sm:shadow-[0_12px_40px_rgba(15,33,103,0.08)]">
        <div className="mx-auto">
          <BrandLogo />
        </div>

        <header className="mt-10 text-center sm:mt-12">
          <h1 className="text-[26px] font-bold tracking-tight text-slate-900">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Log In to manage your account
          </p>
        </header>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Email address
            </label>
            <input
              id="email"
              className={inputClass}
              type="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                className={`${inputClass} pr-12`}
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-lg text-slate-500 hover:text-navy focus-visible:outline-2 focus-visible:outline-blue-700"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setShowPasswordHelp((visible) => !visible)}
              className="text-sm font-semibold text-blue-700 hover:text-blue-900 hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              aria-expanded={showPasswordHelp}
            >
              Forgot password?
            </button>
          </div>

          {showPasswordHelp && (
            <p className="rounded-lg bg-blue-50 px-3.5 py-3 text-sm leading-5 text-blue-950">
              Password reset isn’t available in this demo yet. Please use the
              password you chose when you created your account.
            </p>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 px-3.5 py-3 text-sm text-red-800"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-navy px-4 text-sm font-bold text-white transition hover:bg-[#19347f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-wait disabled:opacity-60"
          >
            {submitting ? "Signing in…" : "Log In"}
            {!submitting && <ArrowRight size={17} />}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3 text-xs text-slate-500">
          <span className="h-px flex-1 bg-slate-200" />
          <span>or</span>
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <Link
          href="/signup"
          className="flex h-12 w-full items-center justify-center rounded-full border border-slate-400 bg-white text-sm font-semibold text-slate-800 transition hover:border-navy hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
        >
          Sign Up
        </Link>

        <p className="mt-auto pt-10 text-center text-xs leading-5 text-slate-500">
          <br />
        </p>
      </section>

      <footer className="flex flex-wrap justify-center gap-x-5 gap-y-2 px-4 py-5 text-xs text-slate-500">
        <span>Contact Us</span>
        <span>Privacy</span>
        <span>Legal</span>
        <span>Policy Updates</span>
        <span>Worldwide</span>
      </footer>
    </main>
  );
}
