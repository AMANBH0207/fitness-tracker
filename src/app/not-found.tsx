import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center">
            <h1 className="text-6xl font-bold">404</h1>

            <p className="mt-4 text-muted-foreground">
                The page you are looking for doesn't exist.
            </p>

            <Link
                href="/dashboard"
                className="mt-6 rounded-lg bg-emerald-600 px-4 py-2 text-white"
            >
                Go to Dashboard
            </Link>
        </div>
    );
}