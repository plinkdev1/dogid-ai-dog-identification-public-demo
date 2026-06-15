import { useAuthActions } from "@/mock/auth";
import { useAction, useQuery } from "@/mock/dataClient";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router";
import { api } from "@/generated/api";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useTurnstile } from "@/components/Turnstile";
import { useT, type TFunction } from "@/i18n";
import { BRANDING } from "@/lib/branding";
import { MIGRATION_TOKEN_KEY } from "@/lib/guestMigration";
import { cn } from "@/lib/utils";

type Flow = "signIn" | "signUp";
/** Sub-screens for the email-code flows (active only with RESEND_API_KEY). */
type Step = "form" | "verify" | "forgot" | "resetCode";

/**
 * Social providers — buttons render only for providers configured on the
 * deployment (AUTH_<PROVIDER>_ID/SECRET env vars; docs/AUTH.md). Brand
 * marks are tiny inline SVG paths so no icon dependency is pulled in.
 */
const SOCIAL_PROVIDERS = [
  {
    id: "google",
    name: "Google",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" aria-hidden>
        <path
          fill="#4285F4"
          d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.1h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.6 2.8c2.2-2 3.8-5 3.8-8.5z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.8-5L1.4 17.3C3.4 21.3 7.4 24 12 24z"
        />
        <path
          fill="#FBBC05"
          d="M5.2 14.4c-.2-.7-.4-1.4-.4-2.2s.1-1.5.4-2.2L1.4 7.1C.5 8.6 0 10.2 0 12s.5 3.4 1.4 4.9l3.8-2.5z"
        />
        <path
          fill="#EA4335"
          d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.3-3.2C16.9 1 14.2 0 12 0 7.4 0 3.4 2.7 1.4 6.7l3.8 2.9c.9-2.8 3.6-4.9 6.8-4.9z"
        />
      </svg>
    ),
  },
  {
    id: "facebook",
    name: "Facebook",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" aria-hidden>
        <path
          fill="#1877F2"
          d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.3l-.5 3.5h-2.8v8.4A12 12 0 0 0 24 12z"
        />
      </svg>
    ),
  },
  {
    id: "apple",
    name: "Apple",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" aria-hidden>
        <path
          fill="currentColor"
          d="M16.4 12.9c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-2-.9-3.2-.9C6.4 7.3 4.8 8.3 4 9.8c-1.8 3-.5 7.5 1.3 9.9.8 1.2 1.8 2.5 3.1 2.5 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.2-1.2 3.1-2.4 1-1.4 1.3-2.7 1.4-2.8-.1-.1-2.7-1-2.7-4.1zM14 5.6c.7-.8 1.1-1.9 1-3.1-1 .1-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.5 2.9-1.4z"
        />
      </svg>
    ),
  },
  {
    id: "twitter",
    name: "X",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
        <path
          fill="currentColor"
          d="M18.2 2h3.3l-7.2 8.3L22.8 22h-6.6l-5.2-6.8L5 22H1.7l7.7-8.8L1.2 2H8l4.7 6.2L18.2 2zm-1.2 18h1.8L7 3.9H5L17 20z"
        />
      </svg>
    ),
  },
  {
    id: "github",
    name: "GitHub",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" aria-hidden>
        <path
          fill="currentColor"
          d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C16.6 4.8 17.6 5 17.6 5c.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6a11.5 11.5 0 0 0 7.8-10.9A11.5 11.5 0 0 0 12 .5z"
        />
      </svg>
    ),
  },
] as const;

/** Turns backend auth failures into actionable guidance. */
function guestErrorHint(error: unknown, t: TFunction): string {
  const message = error instanceof Error ? error.message : String(error);
  if (/JWT_PRIVATE_KEY|JWKS/i.test(message)) {
    return t("auth.errorGuestKeys");
  }
  return t("auth.errorGuest");
}

export function AuthPage() {
  const t = useT();
  const { signIn } = useAuthActions();
  const social = useQuery(api.authProviders.available);
  const [flow, setFlow] = useState<Flow>("signUp");
  const [step, setStep] = useState<Step>("form");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [busy, setBusy] = useState<"form" | "guest" | string | null>(null);
  const [error, setError] = useState<string | null>(null);
  // Sign-up CAPTCHA (phase #7) — only active when the operator sets a key.
  const verifyCaptcha = useAction(api.captcha.verify);
  const captcha = useTurnstile(social?.captchaSiteKey || undefined);
  const captchaOn = Boolean(social?.captchaSiteKey);

  const availableSocial = SOCIAL_PROVIDERS.filter((p) => social?.[p.id as keyof typeof social]);

  const socialSignIn = async (providerId: string) => {
    setBusy(providerId);
    setError(null);
    try {
      await signIn(providerId);
    } catch {
      setError(t("auth.errorSignIn"));
      setBusy(null);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy("form");
    setError(null);
    try {
      // CAPTCHA gate on sign-up (phase #7): verify the Turnstile token
      // server-side before creating the account.
      if (flow === "signUp" && captchaOn) {
        const result = await verifyCaptcha({ email, token: captcha.token });
        if (result.enabled && !result.ok) {
          setError(t("auth.captchaFailed"));
          captcha.reset();
          setBusy(null);
          return;
        }
      }
      const result = await signIn("password", { email, password, flow });
      // With RESEND_API_KEY configured the Password provider pauses
      // sign-up until the emailed 8-digit code is entered (docs/AUTH.md).
      if (!result.signingIn) {
        setStep("verify");
        setBusy(null);
      }
    } catch {
      setError(flow === "signIn" ? t("auth.errorSignIn") : t("auth.errorSignUp"));
      if (captchaOn) captcha.reset();
      setBusy(null);
    }
  };

  const verifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy("form");
    setError(null);
    try {
      await signIn("password", { email, code, flow: "email-verification" });
    } catch {
      setError(t("auth.codeInvalid"));
      setBusy(null);
    }
  };

  const sendReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy("form");
    setError(null);
    try {
      await signIn("password", { email, flow: "reset" });
      setStep("resetCode");
    } catch {
      setError(t("auth.errorSignIn"));
    } finally {
      setBusy(null);
    }
  };

  const doReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy("form");
    setError(null);
    try {
      await signIn("password", { email, code, newPassword, flow: "reset-verification" });
    } catch {
      setError(t("auth.codeInvalid"));
      setBusy(null);
    }
  };

  const backToForm = () => {
    setStep("form");
    setCode("");
    setNewPassword("");
    setError(null);
  };

  const guest = async () => {
    setBusy("guest");
    setError(null);
    try {
      await signIn("anonymous");
    } catch (err) {
      setError(guestErrorHint(err, t));
      setBusy(null);
    }
  };

  return (
    <div className="flex h-full flex-col px-6 pt-12 pb-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center text-center gap-3 mb-8"
      >
        <img
          src={BRANDING.assets.icon}
          alt=""
          className="h-20 w-20 rounded-[1.75rem] shadow-(--shadow-float)"
        />
        <h1 className="text-3xl font-extrabold tracking-tight">{BRANDING.name}</h1>
        <p className="text-muted-foreground text-sm">{BRANDING.tagline}</p>
      </motion.div>

      {localStorage.getItem(MIGRATION_TOKEN_KEY) && (
        <div className="mb-4 rounded-xl border border-primary/30 bg-primary-soft/60 px-4 py-3 text-center text-xs font-semibold text-primary-strong">
          {t("auth.guestDataKept")}
        </div>
      )}

      {step === "verify" && (
        <form onSubmit={verifyCode} className="space-y-4">
          <div>
            <h2 className="text-lg font-extrabold">{t("auth.codeTitle")}</h2>
            <p className="text-sm text-muted-foreground mt-1">{t("auth.codeDesc", { email })}</p>
          </div>
          <Field label={t("auth.codeLabel")}>
            <Input
              required
              autoFocus
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="········"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 8))}
            />
          </Field>
          {error ? <p className="text-sm text-destructive font-medium">{error}</p> : null}
          <Button size="lg" className="w-full" disabled={busy !== null || code.length < 8}>
            {busy === "form" ? (
              <Spinner className="border-white border-t-transparent" />
            ) : (
              t("auth.codeVerify")
            )}
          </Button>
          <Button type="button" variant="ghost" size="lg" className="w-full" onClick={backToForm}>
            {t("auth.back")}
          </Button>
        </form>
      )}

      {step === "forgot" && (
        <form onSubmit={sendReset} className="space-y-4">
          <div>
            <h2 className="text-lg font-extrabold">{t("auth.resetTitle")}</h2>
            <p className="text-sm text-muted-foreground mt-1">{t("auth.resetDesc")}</p>
          </div>
          <Field label={t("auth.email")}>
            <Input
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Field>
          {error ? <p className="text-sm text-destructive font-medium">{error}</p> : null}
          <Button size="lg" className="w-full" disabled={busy !== null}>
            {busy === "form" ? (
              <Spinner className="border-white border-t-transparent" />
            ) : (
              t("auth.resetSend")
            )}
          </Button>
          <Button type="button" variant="ghost" size="lg" className="w-full" onClick={backToForm}>
            {t("auth.back")}
          </Button>
        </form>
      )}

      {step === "resetCode" && (
        <form onSubmit={doReset} className="space-y-4">
          <div>
            <h2 className="text-lg font-extrabold">{t("auth.codeTitle")}</h2>
            <p className="text-sm text-muted-foreground mt-1">{t("auth.codeDesc", { email })}</p>
          </div>
          <Field label={t("auth.codeLabel")}>
            <Input
              required
              autoFocus
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="········"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 8))}
            />
          </Field>
          <Field label={t("auth.newPassword")} hint={t("auth.passwordHint")}>
            <Input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              placeholder="••••••••"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </Field>
          {error ? <p className="text-sm text-destructive font-medium">{error}</p> : null}
          <Button size="lg" className="w-full" disabled={busy !== null || code.length < 8}>
            {busy === "form" ? (
              <Spinner className="border-white border-t-transparent" />
            ) : (
              t("auth.resetDo")
            )}
          </Button>
          <Button type="button" variant="ghost" size="lg" className="w-full" onClick={backToForm}>
            {t("auth.back")}
          </Button>
        </form>
      )}

      {step === "form" && (
        <>
          <div className="grid grid-cols-2 rounded-xl bg-muted p-1 mb-6">
            {(["signUp", "signIn"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setFlow(f);
                  setError(null);
                }}
                className={cn(
                  "h-10 rounded-lg text-sm font-semibold press",
                  flow === f ? "bg-white shadow-sm" : "text-muted-foreground",
                )}
              >
                {f === "signUp" ? t("auth.createAccount") : t("auth.signIn")}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="space-y-4">
            <Field label={t("auth.email")}>
              <Input
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Field>
            <Field
              label={t("auth.password")}
              hint={flow === "signUp" ? t("auth.passwordHint") : undefined}
            >
              <Input
                type="password"
                required
                minLength={8}
                autoComplete={flow === "signUp" ? "new-password" : "current-password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Field>

            {/* CAPTCHA widget — sign-up only, renders when a site key is set */}
            {flow === "signUp" && captchaOn && (
              <div ref={captcha.containerRef} className="flex justify-center" />
            )}

            {error ? <p className="text-sm text-destructive font-medium">{error}</p> : null}

            <Button
              size="lg"
              className="w-full"
              disabled={busy !== null || (flow === "signUp" && captchaOn && !captcha.token)}
            >
              {busy === "form" ? (
                <Spinner className="border-white border-t-transparent" />
              ) : flow === "signUp" ? (
                t("auth.createAccount")
              ) : (
                t("auth.signIn")
              )}
            </Button>

            {flow === "signIn" && social?.emailCodes && (
              <button
                type="button"
                className="block w-full text-center text-xs font-semibold text-primary-strong underline-offset-2 hover:underline"
                onClick={() => {
                  setStep("forgot");
                  setError(null);
                }}
              >
                {t("auth.forgot")}
              </button>
            )}
          </form>

          <div className="flex items-center gap-3 my-6">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground font-medium">{t("common.or")}</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {availableSocial.length > 0 && (
            <div className="space-y-2.5 mb-4">
              {availableSocial.map((provider) => (
                <Button
                  key={provider.id}
                  variant="outline"
                  size="lg"
                  className="w-full"
                  onClick={() => void socialSignIn(provider.id)}
                  disabled={busy !== null}
                >
                  {busy === provider.id ? (
                    <Spinner />
                  ) : (
                    <>
                      {provider.icon}
                      {t("auth.continueWith", { name: provider.name })}
                    </>
                  )}
                </Button>
              ))}
            </div>
          )}

          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={guest}
            disabled={busy !== null}
          >
            {busy === "guest" ? <Spinner /> : t("auth.continueAsGuest")}
          </Button>
          <p className="text-center text-[11px] text-muted-foreground mt-2">
            {t("auth.guestCaveat")}
          </p>
        </>
      )}

      <p className="text-center text-xs text-muted-foreground mt-auto pt-8 text-pretty">
        {t("auth.guestNote")}
      </p>
      <p className="text-center text-[11px] text-muted-foreground/80 pt-3">
        {t("auth.legalPrefix")}{" "}
        <Link to="/legal/terms" className="underline">
          {t("auth.terms")}
        </Link>{" "}
        {t("auth.and")}{" "}
        <Link to="/legal/privacy" className="underline">
          {t("auth.privacy")}
        </Link>
        .
      </p>
    </div>
  );
}
