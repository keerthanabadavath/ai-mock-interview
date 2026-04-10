import React from "react";
import { Play, Code, LineChart, Mic, ArrowRight } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
      <header className="px-6 py-4 flex items-center justify-between border-b border-slate-800">
        <div className="font-bold text-xl tracking-tight text-white flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-indigo-600 flex items-center justify-center">
            <Code size={18} className="text-white" />
          </div>
          MockAI
        </div>
        <div className="flex items-center gap-4 text-sm font-medium">
          <nav className="flex gap-6 mr-4 text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </nav>
          <button className="text-slate-300 hover:text-white transition">Log in</button>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md transition-colors">
            Get Started
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-medium mb-8 border border-indigo-500/20">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          New voice interview model available
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight">
          Master your technical <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
            interviews with AI.
          </span>
        </h1>
        
        <p className="text-xl text-slate-400 mb-12 max-w-2xl">
          Practice coding challenges and system design with a conversational AI interviewer that provides real-time feedback, hints, and actionable analytics.
        </p>
        
        <div className="flex items-center gap-4">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-lg font-medium transition-all hover:scale-105 flex items-center gap-2">
            Start Practicing <ArrowRight size={18} />
          </button>
          <button className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-lg font-medium transition-colors">
            View Live Demo
          </button>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 w-full text-left">
          <FeatureCard 
            icon={<Code size={24} className="text-indigo-400" />}
            title="Real coding interface"
            description="Run code in a real Piston environment with comprehensive test cases and syntax highlighting."
          />
          <FeatureCard 
            icon={<Mic size={24} className="text-cyan-400" />}
            title="Voice interviews"
            description="Talk to our Google STT/TTS powered AI interviewer that adapts to your skill level."
          />
          <FeatureCard 
            icon={<LineChart size={24} className="text-emerald-400" />}
            title="Actionable analytics"
            description="Identify weak spots with detailed performance metrics on time-complexity and communication."
          />
        </div>
      </main>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors">
      <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}
