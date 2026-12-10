
"use client";

import { Eye, EyeOff, LockKeyhole, UserRound } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { useAppLoader } from "@/components/feedback/loading-provider";
import { loginAction } from "@/server/actions/login";
import {
  loginTranslations,
  type LoginLanguage,
} from "@/app/(auth)/login/page";

const BANK_MAINTENANCE_MODE =
  process.env.NEXT_PUBLIC_BANK_MAINTENANCE_MODE === "true";

interface LoginFormProps {
  language?: LoginLanguage;
}

export function LoginForm({ language = "en" }: LoginFormProps) {
  const { showLoader, hideLoader, navigateWithLoader } = useAppLoader();
  const t = loginTranslations[language];

  if (BANK_MAINTENANCE_MODE) {
  return (
    <div className="space-y-6 text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#eaf3f7] text-[#006f8d]">
        <LockKeyhole size={34} />
      </div>

      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00799a]">
          Scheduled maintenance
        </p>

        <h2 className="text-2xl font-bold tracking-tight text-[#173743]">
          Banking services temporarily unavailable
        </h2>

        <p className="mx-auto max-w-sm text-sm leading-6 text-[#718087]">
          We are currently performing essential maintenance to
          improve your banking experience. Online banking and
          account access will be temporarily unavailable.
        </p>
      </div>

      <div className="rounded-xl border border-[#dce8ec] bg-[#f7fafb] px-4 py-3">
        <p className="text-sm font-semibold text-[#294247]">
          We’ll be back shortly.
        </p>
        <p className="mt-1 text-xs text-[#718087]">
          Thank you for your patience and understanding.
        </p>
      </div>

      <p className="text-xs text-[#82939b]">
        Your funds and account information remain secure.
      </p>
    </div>
  );
}

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setError(null);
    setLoading(true);
    showLoader();

    try {
      const result = await loginAction({ email, password });

      if (!result.success) {
        setError(result.error ?? t.error);
        hideLoader();
        setLoading(false);
        return;
      }

      navigateWithLoader(result.redirectTo ?? "/");
    } catch (error) {
      console.error("Login error:", error);
      setError("Something went wrong while signing in. Please try again.");
      hideLoader();
      setLoading(false);
    }
  }

  return (
    <form method="POST" onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-sm font-semibold text-[#263943]"
        >
          {t.email}
        </label>

        <div className="relative">
          <UserRound
            size={19}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#82939b]"
          />
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
            disabled={loading}
            placeholder={t.emailPlaceholder}
            className="h-[49px] w-full rounded-xl border border-[#dce5e8] bg-[#fbfcfd] pl-11 pr-4 text-sm text-[#173743] outline-none transition placeholder:text-[#a1adb2] focus:border-[#00799a] focus:bg-white focus:ring-4 focus:ring-[#00799a]/[0.08] disabled:opacity-60"
          />
        </div>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between gap-3">
          <label
            htmlFor="password"
            className="text-sm font-semibold text-[#263943]"
          >
            {t.password}
          </label>

          <Link
            href="/forgot-password"
            onClick={(event) => {
              event.preventDefault();
              navigateWithLoader("/forgot-password");
            }}
            className="text-xs font-semibold text-[#00799a] hover:text-[#005e78] hover:underline"
          >
            {t.forgotPassword}
          </Link>
        </div>

        <div className="relative">
          <LockKeyhole
            size={19}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#82939b]"
          />
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
            disabled={loading}
            placeholder={t.passwordPlaceholder}
            className="h-[49px] w-full rounded-xl border border-[#dce5e8] bg-[#fbfcfd] pl-11 pr-12 text-sm text-[#173743] outline-none transition placeholder:text-[#a1adb2] focus:border-[#00799a] focus:bg-white focus:ring-4 focus:ring-[#00799a]/[0.08] disabled:opacity-60"
          />

          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            disabled={loading}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#82939b] transition hover:bg-[#edf3f5] hover:text-[#173743]"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      <label className="flex cursor-pointer items-center gap-2.5 pt-0.5">
        <input
          type="checkbox"
          checked={rememberMe}
          onChange={(event) => setRememberMe(event.target.checked)}
          disabled={loading}
          className="h-4 w-4 rounded accent-[#00799a]"
        />
        <span className="text-xs font-medium text-[#60727a]">
          {t.rememberMe}
        </span>
      </label>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-100 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="flex h-[49px] w-full items-center justify-center rounded-xl bg-[#006f8d] text-sm font-bold text-white shadow-[0_5px_14px_rgba(0,111,141,0.16)] transition hover:bg-[#005c75] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? t.signingIn : t.signIn}
      </button>

      <p className="pt-0.5 text-center text-xs text-[#718087]">
        {t.noAccount}{" "}
        <Link
          href="/register"
          className="font-bold text-[#00799a] hover:underline"
        >
          {t.createAccount}
        </Link>
      </p>
    </form>
  );
}
