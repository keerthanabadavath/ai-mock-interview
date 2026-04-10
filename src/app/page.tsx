'use client';

import React from "react";
import { Play, Code, LineChart, Mic, ArrowRight, Sparkles, Shield, Zap } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/lib/auth/AuthProvider";

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-indigo-600/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-cyan-500/6 rounded-full blur-[120px] pointer-events-none" />

      <header className="px-6 py-4 flex items-center justify-between border-b border-slate-800/50 relative z-10">
        <div className="font-bold text-xl tracking-tight text-white flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Code size={18} className="text-white" />
          </div>
          MockAI
        </div>
        <div className="flex items-center gap-4 text-sm font-medium">
          <nav className="flex gap-6 mr-4 text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a>
          </nav>
          {user ? (
            <Link href="/dashboard" className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg transition-all hover:shadow-lg hover:shadow-indigo-500/20">
              Dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" className="text-slate-300 hover:text-white transition">
                Log in
              </Link>
              <Link href="/login" className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg transition-all hover:shadow-lg hover:shadow-indigo-500/20">
                Get Started
              </Link>
            </>
          )}
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center max-w-5xl mx-auto relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-medium mb-8 border border-indigo-500/20 animate-fade-in">
          <Sparkles size={14} className="text-indigo-400" />
          Powered by Google Gemini AI
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1] animate-slide-up">
          Master your technical <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400">
            interviews with AI.
          </span>
        </h1>

        <p className="text-xl text-slate-400 mb-12 max-w-2xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Practice coding challenges, system design, and behavioral questions with an AI interviewer that provides real-time feedback and actionable analytics.
        </p>

        <div className="flex items-center gap-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <Link
            href={user ? "/dashboard" : "/login"}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-medium transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-indigo-500/25 flex items-center gap-2"
          >
            Start Practicing <ArrowRight size={18} />
          </Link>
          <Link
            href="/problems"
            className="bg-slate-800/80 hover:bg-slate-700 text-white px-8 py-4 rounded-xl font-medium transition-all border border-slate-700/50"
          >
            Browse Problems
          </Link>
        </div>

        {/* Feature Cards */}
        <div id="features" className="mt-28 grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left">
          <FeatureCard
            icon={<Code size={24} className="text-indigo-400" />}
            title="Real Coding Environment"
            description="Write and execute code with Monaco Editor + Piston engine. Support for Python, JavaScript, Java, C++ and more."
          />
          <FeatureCard
            icon={<Mic size={24} className="text-cyan-400" />}
            title="Voice Interviews"
            description="Simulate real interviews with AI-powered speech-to-text and text-to-speech for natural conversations."
          />
          <FeatureCard
            icon={<LineChart size={24} className="text-emerald-400" />}
            title="Smart Analytics"
            description="Track your progress with detailed performance metrics, identify weak spots, and get personalized study plans."
          />
        </div>

        {/* How it Works */}
        <div id="how-it-works" className="mt-28 w-full text-left">
          <h2 className="text-3xl font-bold text-center mb-16">
            How it <span className="text-indigo-400">works</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StepCard
              step="01"
              icon={<Shield size={24} className="text-indigo-400" />}
              title="Sign In"
              description="Quick email sign-up. Your progress is saved across sessions."
            />
            <StepCard
              step="02"
              icon={<Zap size={24} className="text-amber-400" />}
              title="Practice"
              description="Choose from coding problems, MCQs, or voice interviews. AI adapts to your level."
            />
            <StepCard
              step="03"
              icon={<Sparkles size={24} className="text-emerald-400" />}
              title="Get Feedback"
              description="Gemini AI reviews your code, evaluates answers, and gives actionable improvement tips."
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-800/50 py-8 text-center text-slate-500 text-sm relative z-10">
        Built with Next.js, Supabase & Gemini AI
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all hover:shadow-lg hover:shadow-slate-900/50 group">
      <div className="w-12 h-12 rounded-xl bg-slate-800/80 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2 text-white">{title}</h3>
      <p className="text-slate-400 leading-relaxed text-sm">{description}</p>
    </div>
  );
}

function StepCard({ step, icon, title, description }: { step: string; icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="relative p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
      <div className="text-5xl font-black text-slate-800/50 absolute top-3 right-4">{step}</div>
      <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2 text-white">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
