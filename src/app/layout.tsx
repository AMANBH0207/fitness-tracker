import type { Metadata } from "next";
import { cookies } from "next/headers";
import localFont from "next/font/local";
import ReduxProvider from "@/providers/ReduxProvider";
import AuthProvider from "@/providers/AuthProvider";
import "./globals.css";

const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "FitTrack",
  description: "Log your activity, nutrition, and progress in one place.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const theme = (await cookies()).get("fittrack-theme")?.value;
  return (
    <html lang="en" className={`${geist.variable} ${theme === "light" ? "" : "dark"} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <ReduxProvider><AuthProvider>{children}</AuthProvider></ReduxProvider>
      </body>
    </html>
  );
}
