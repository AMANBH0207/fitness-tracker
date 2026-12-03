"use client";

import GoogleLogin from "@/components/google-login";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Eye, EyeOff, Heart } from "lucide-react";
import { loginSchema, signupFormSchema } from "@/lib/validations";
import { useLoginMutation, useSignupMutation } from "@/store/api/authApi";

const initial = { firstName: "", lastName: "", email: "", password: "", confirmPassword: "" };
type Field = keyof typeof initial;
const labels = { firstName: "First Name", lastName: "Last Name", email: "Email Address", password: "Password", confirmPassword: "Confirm Password" };
const placeholders = { firstName: "John", lastName: "Doe", email: "you@example.com", password: "••••••••", confirmPassword: "••••••••" };

export default function AuthForm({ mode, googleClientId }: { mode: "signup" | "login"; googleClientId?: string }) {
  const registering = mode === "signup";
  const router = useRouter();
  const [login, loginState] = useLoginMutation();
  const [signup, signupState] = useSignupMutation();
  const busy = signupState.isLoading || loginState.isLoading;
  const [values, setValues] = useState(initial);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [visible, setVisible] = useState<Partial<Record<Field, boolean>>>({});
  const [serverError, setServerError] = useState("");
  const [duplicateEmail, setDuplicateEmail] = useState(false);

  const result = registering ? signupFormSchema.safeParse(values) : loginSchema.safeParse(values);
  const errors: Partial<Record<Field, string>> = {};
  for (const issue of result.error?.issues ?? []) {
    errors[issue.path[0] as Field] ??= issue.message;
  }
  if (duplicateEmail) errors.email = "This email is already registered.";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setSubmitted(true);
    setServerError("");
    const firstError = Object.keys(errors)[0];
    if (firstError) {
      const input = event.currentTarget.elements.namedItem(firstError);
      if (input instanceof HTMLInputElement) input.focus();
      return;
    }
    try {
      if (registering) {
        const { firstName, lastName, email, password } = signupFormSchema.parse(values);
        await signup({ firstName, lastName, email, password }).unwrap();
        router.push("/login?registered=true");
      } else {
        await login(loginSchema.parse(values)).unwrap();
        router.push("/dashboard");
      }
    } catch (error) {
      if (registering && typeof error === "object" && error && "status" in error && error.status === 409) {
        setDuplicateEmail(true);
        document.getElementById("email")?.focus();
      } else if (typeof error === "object" && error && "data" in error &&
        error.data && typeof error.data === "object" && "message" in error.data && typeof error.data.message === "string") {
        setServerError(error.data.message);
      } else {
        setServerError("Could not complete the request. Please try again.");
      }
    }
  }

  function field(key: Field, autoComplete: string) {
    const isPassword = key === "password" || key === "confirmPassword";
    const error = (submitted || touched[key]) && errors[key];
    return (
      <div>
        <label htmlFor={key} className="mb-2 block text-sm font-medium">{labels[key]}</label>
        <div className="relative">
          <input id={key} name={key} autoComplete={autoComplete} required
            type={isPassword && !visible[key] ? "password" : key === "email" ? "email" : "text"}
            placeholder={placeholders[key]} value={values[key]}
            aria-invalid={Boolean(error)} aria-describedby={error ? key + "-error" : undefined}
            onBlur={() => setTouched(previous => ({ ...previous, [key]: true }))}
            onChange={event => {
              setValues({ ...values, [key]: event.target.value });
              setServerError("");
              if (key === "email") setDuplicateEmail(false);
            }}
            className={`w-full rounded-lg border border-border bg-card px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500 aria-invalid:border-red-500 aria-invalid:focus:ring-red-500 ${isPassword ? "pr-12" : ""}`}
          />
          {isPassword && (
            <button type="button" aria-label={`${visible[key] ? "Hide" : "Show"} ${labels[key].toLowerCase()}`}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              onClick={() => setVisible({ ...visible, [key]: !visible[key] })}>
              {visible[key] ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </button>
          )}
        </div>
        {error && <p id={key + "-error"} className="mt-1 text-sm text-red-700 dark:text-red-300">{error}</p>}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-center gap-2">
        <div className="grid size-10 place-items-center rounded-lg bg-emerald-500"><Heart className="size-6 text-white" /></div>
        <span className="text-2xl font-bold">FitTrack</span>
      </div>
      <div className="text-center">
        <h1 className="mb-2 text-3xl font-bold">{registering ? "Create Account" : "Welcome Back"}</h1>
        <p className="text-muted-foreground">{registering ? "Join FitTrack and start tracking your fitness goals" : "Sign in to your account to continue"}</p>
      </div>
      {googleClientId && <GoogleLogin clientId={googleClientId} onError={setServerError} />}
      {serverError && <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{serverError}</div>}
      <form onSubmit={submit} noValidate className="space-y-4">
        {registering && <div className="grid grid-cols-2 gap-4">{field("firstName", "given-name")}{field("lastName", "family-name")}</div>}
        {field("email", "email")}
        {field("password", registering ? "new-password" : "current-password")}
        {registering ? field("confirmPassword", "new-password") : (
          <div className="flex justify-end"><Link href="/forgot-password" className="text-sm font-medium text-emerald-600 hover:text-emerald-700">Forgot password?</Link></div>
        )}
        <button type="submit" disabled={busy} className="w-full rounded-lg bg-emerald-500 px-4 py-2 font-medium text-white transition-colors hover:bg-emerald-600 disabled:opacity-50">
          {registering ? (busy ? "Creating Account..." : "Create Account") : (busy ? "Signing in..." : "Sign In")}
        </button>
      </form>
      <p className="text-center text-muted-foreground">
        {registering ? "Already have an account? " : "Don't have an account? "}
        <Link href={registering ? "/login" : "/signup"} className="font-medium text-emerald-600 hover:text-emerald-700">
          {registering ? "Sign in here" : "Sign up here"}
        </Link>
      </p>
    </div>
  );
}
