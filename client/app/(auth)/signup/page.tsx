"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  UserRound,
} from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { apiRequest } from "@/lib/api";

type AccountType = "PERSONAL" | "BUSINESS";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-navy focus:ring-2 focus:ring-navy/15";

const accountOptions: {
  type: AccountType;
  title: string;
  description: string;
  details: string;
  Icon: typeof UserRound;
}[] = [
  {
    type: "PERSONAL",
    title: "Personal",
    description: "Send and manage money for yourself.",
    details:
      "Shop online without sharing your payment info",
      
    Icon: UserRound,
  },
  {
    type: "BUSINESS",
    title: "Business",
    description: "Manage a demo wallet for your business.",
    details:
      "Acceps more forms of payment so you dont miss sale",
    Icon: BriefcaseBusiness,
  },
];

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState<"type" | "details">("type");
  const [accountType, setAccountType] = useState<AccountType>("PERSONAL");
  const [expandedType, setExpandedType] = useState<AccountType | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await apiRequest("/auth/signup", {
        method: "POST",
        body: JSON.stringify(form),
      });
      router.replace("/");
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Could not create account",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col bg-[#f3f6fa] sm:items-center sm:justify-center sm:px-6 sm:py-8">
      <section className="flex min-h-screen w-full flex-1 flex-col bg-white px-5 pb-6 pt-5 sm:min-h-[700px] sm:max-w-[440px] sm:flex-none sm:rounded-2xl sm:border sm:border-slate-200 sm:px-7 sm:shadow-[0_12px_40px_rgba(15,33,103,0.08)]">
        <header className="flex items-center justify-between border-b border-slate-100 pb-4">
          {step === "details" ? (
            <button
              type="button"
              onClick={() => {
                setError(null);
                setStep("type");
              }}
              className="flex items-center gap-1.5 rounded-lg py-2 pr-2 text-sm font-semibold text-slate-600 hover:text-navy focus-visible:outline-2 focus-visible:outline-navy"
            >
              <ArrowLeft size={17} />
              Back
            </button>
          ) : (
            <span className="w-14" aria-hidden="true" />
          )}
          <BrandLogo />
          <Link
            href="/login"
            className="rounded-full px-3 py-2 text-sm font-semibold text-navy hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-navy"
          >
            Log in
          </Link>
        </header>

        {step === "type" ? (
          <>
            <section className="flex-1 pb-5 pt-7">
              <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-link">
                Sign up for PayPal
              </p>
              <h1 className="mt-2 text-center text-2xl font-bold tracking-tight text-slate-900"></h1>
              <p className="mx-auto mt-2 max-w-xs text-center text-sm leading-5 text-slate-600">
                
              </p>

              <div className="mt-7 space-y-3">
                {accountOptions.map(
                  ({ type, title, description, details, Icon }) => {
                    const selected = accountType === type;
                    const expanded = expandedType === type;
                    return (
                      <article
                        key={type}
                        className={`rounded-2xl border-2 transition ${
                          selected
                            ? "border-navy bg-[#f1f5ff]"
                            : "border-slate-200 bg-white"
                        }`}
                      >
                        <button
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setAccountType(type)}
                          className="flex w-full items-start gap-3 p-4 text-left focus-visible:rounded-2xl focus-visible:outline-2 focus-visible:outline-navy"
                        >
                          <span
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                              selected
                                ? "bg-navy text-white"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            <Icon size={22} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-2">
                              <span className="font-bold text-slate-900">
                                {title}
                              </span>
                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                  selected
                                    ? "border-navy bg-navy text-white"
                                    : "border-slate-400 text-transparent"
                                }`}
                                aria-hidden="true"
                              >
                                <Check size={13} strokeWidth={3} />
                              </span>
                            </span>
                            <span className="mt-1 block text-sm leading-5 text-slate-600">
                              {description}
                            </span>
                          </span>
                        </button>
                        <div className="px-4 pb-3 pl-[4.25rem]">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedType(expanded ? null : type)
                            }
                            aria-expanded={expanded}
                            className="inline-flex items-center gap-1 rounded text-sm font-semibold text-navy hover:underline focus-visible:outline-2 focus-visible:outline-navy"
                          >
                            More details
                            <ChevronDown
                              size={15}
                              className={`transition-transform ${
                                expanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          {expanded && (
                            <p className="mt-2 text-sm leading-5 text-slate-600">
                              {details}
                            </p>
                          )}
                        </div>
                      </article>
                    );
                  },
                )}
              </div>
            </section>

            <div className="sticky bottom-0 -mx-5 border-t border-slate-100 bg-white px-5 pt-4 sm:-mx-7 sm:px-7">
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  setStep("details");
                }}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-navy text-sm font-bold text-white transition hover:bg-[#19347f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                Get Started
              </button>
              <p className="mt-3 text-center text-xs leading-5 text-slate-500">
              
              </p>
            </div>
          </>
        ) : (
          <section className="flex-1 pt-6">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-link">
              
            </p>
            <h1 className="mt-2 text-center text-2xl font-bold tracking-tight text-slate-900">
              Let get Started
            </h1>
            <p className="mb-5 mt-2 text-center text-sm text-slate-600">
              
            </p>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Full name
                </label>
                <input
                  id="name"
                  className={inputClass}
                  autoComplete="name"
                  minLength={2}
                  maxLength={100}
                  required
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                />
              </div>
              <div>
                <label
                  htmlFor="signup-email"
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Email address
                </label>
                <input
                  id="signup-email"
                  className={inputClass}
                  type="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  required
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Phone number
                </label>
                <input
                  id="phone"
                  className={inputClass}
                  type="tel"
                  autoComplete="tel"
                  minLength={7}
                  maxLength={30}
                  required
                  value={form.phone}
                  onChange={(event) =>
                    setForm({ ...form, phone: event.target.value })
                  }
                />
              </div>
              <div>
                <label
                  htmlFor="address"
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Address
                </label>
                <input
                  id="address"
                  className={inputClass}
                  autoComplete="street-address"
                  minLength={3}
                  maxLength={250}
                  required
                  value={form.address}
                  onChange={(event) =>
                    setForm({ ...form, address: event.target.value })
                  }
                />
              </div>
              <div>
                <label
                  htmlFor="signup-password"
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Password
                </label>
                <input
                  id="signup-password"
                  className={inputClass}
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  maxLength={128}
                  required
                  value={form.password}
                  onChange={(event) =>
                    setForm({ ...form, password: event.target.value })
                  }
                />
              </div>
              <p className="text-xs leading-5 text-slate-500">
                
              </p>
              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-red-50 p-3.5 text-sm text-red-800"
                >
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="flex h-12 w-full items-center justify-center rounded-full bg-navy text-sm font-bold text-white transition hover:bg-[#19347f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-wait disabled:opacity-60"
              >
                {submitting ? "Creating account…" : "Create account"}
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-slate-600">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-blue-700 underline underline-offset-2"
              >
                Log in
              </Link>
            </p>
          </section>
        )}
      </section>

      <footer className="flex flex-wrap justify-center gap-x-5 gap-y-2 px-4 py-4 text-xs text-slate-500">
        
      </footer>
    </main>
  );
}
