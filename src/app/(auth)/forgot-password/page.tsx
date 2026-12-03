import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Reset password</h1>
      <p className="text-muted-foreground">Email password recovery is currently unavailable.</p>
      <Link href="/login" className="font-medium underline">Back to sign in</Link>
    </section>
  );
}
