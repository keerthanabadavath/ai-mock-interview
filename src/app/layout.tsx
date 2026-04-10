import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth/AuthProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MockAI — AI-Powered Interview Preparation",
  description:
    "Master technical interviews with AI-driven coding challenges, voice mock interviews, and real-time analytics. Powered by Gemini AI.",
  keywords: ["mock interview", "coding practice", "AI feedback", "DSA", "interview prep"],
  openGraph: {
    title: "MockAI — AI-Powered Interview Preparation",
    description: "Master technical interviews with AI-driven feedback.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-50 font-sans">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
