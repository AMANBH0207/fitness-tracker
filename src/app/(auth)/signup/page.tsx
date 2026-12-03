import AuthForm from "@/components/auth-form";

export default function Page() {
  return <AuthForm googleClientId={process.env.GOOGLE_CLIENT_ID} mode="signup" />;
}
