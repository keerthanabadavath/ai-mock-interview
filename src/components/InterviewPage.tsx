import React, { useState } from "react";
import { Mic, MicOff, Video, VideoOff, Phone, MessageSquare, Volume2, Maximize } from "lucide-react";

export default function InterviewPage() {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  return (
    <div className="h-screen bg-slate-950 flex flex-col font-sans text-slate-200 overflow-hidden relative">
      {/* Background glowing effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-950/50 backdrop-blur-md z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-indigo-600/20 flex items-center justify-center text-indigo-400 border border-indigo-500/30">
            <Volume2 size={16} />
          </div>
          <span className="font-semibold text-white">System Design: URL Shortener</span>
          <span className="px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 text-xs font-medium border border-rose-500/20 animate-pulse flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-rose-500"></div> Live
          </span>
        </div>
        <div className="font-mono text-slate-400">
          24:12
        </div>
      </header>

      <main className="flex-1 p-4 md:p-6 flex gap-4 md:gap-6 w-full max-w-7xl mx-auto z-10 h-[calc(100vh-4rem-5rem)]">
        
        {/* Main Video Area (AI Interviewer) */}
        <div className="flex-1 bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden relative shadow-2xl flex flex-col items-center justify-center">
          
          {/* Avatar representation of AI */}
          <div className="w-48 h-48 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center shadow-[0_0_60px_rgba(99,102,241,0.3)] relative">
            <div className="absolute inset-0 rounded-full bg-white/20 animate-ping opacity-20"></div>
            <Volume2 size={64} className="text-white" />
          </div>
          
          <h2 className="mt-8 text-2xl font-medium text-white">Alex (AI Interviewer)</h2>
          
          <div className="mt-12 max-w-lg text-center bg-slate-950/50 p-4 rounded-xl border border-slate-800 backdrop-blur-sm">
            <p className="text-lg text-slate-300">
              "Could you elaborate on how you would handle potential hash collisions in your shortened URLs?"
            </p>
          </div>

          <div className="absolute bottom-4 right-4 flex gap-2">
            <button className="w-10 h-10 rounded-full bg-slate-800/80 backdrop-blur flex items-center justify-center hover:bg-slate-700 transition">
              <Maximize size={18} />
            </button>
          </div>
        </div>

        {/* Sidebar Panel (User Video & Chat Transcript) */}
        <div className="w-80 flex flex-col gap-4">
          {/* User Camera Widget */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden aspect-video relative">
            {isVideoOff ? (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
                <VideoOff size={32} className="text-slate-500" />
              </div>
            ) : (
              <img 
                src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=600&auto=format&fit=crop" 
                alt="User view" 
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute bottom-2 left-2 bg-slate-950/60 backdrop-blur px-2 py-1 rounded text-xs flex items-center gap-1.5">
              You {isMuted && <MicOff size={12} className="text-rose-400" />}
            </div>
          </div>

          {/* Transcript/Discussion */}
          <div className="flex-1 bg-slate-900 rounded-2xl border border-slate-800 flex flex-col overflow-hidden">
            <div className="p-3 border-b border-slate-800 bg-slate-950/50 flex items-center gap-2">
              <MessageSquare size={16} className="text-slate-400" />
              <span className="font-medium text-sm text-slate-300">Transcript</span>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm">
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-indigo-600 flex-shrink-0 flex items-center justify-center text-[10px] font-bold">AI</div>
                <div className="text-slate-300">
                  <p>Welcome! Today we will design a URL Shortener like bit.ly. Let's start by discussing the key requirements.</p>
                </div>
              </div>
              <div className="flex gap-3 flex-row-reverse">
                <div className="w-6 h-6 rounded-full bg-slate-700 flex-shrink-0 flex items-center justify-center text-[10px] font-bold">You</div>
                <div className="text-slate-400 text-right">
                  <p>Sure, the main functional requirements are that given a long URL, it generates a short one, and when users click the short link, it redirects them.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-indigo-600 flex-shrink-0 flex items-center justify-center text-[10px] font-bold border border-indigo-400">AI</div>
                <div className="text-slate-200 bg-indigo-600/10 p-2 rounded-lg border border-indigo-500/20">
                  <p>Could you elaborate on how you would handle potential hash collisions in your shortened URLs?</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Control Bar (Fixed Bottom) */}
      <div className="h-20 border-t border-slate-800 bg-slate-950/80 backdrop-blur-md flex items-center justify-center gap-4 z-10">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className={`w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-lg ${
            isMuted ? "bg-rose-500/20 text-rose-500 border border-rose-500/50" : "bg-slate-800 text-white hover:bg-slate-700"
          }`}
        >
          {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
        </button>
        
        <button 
          onClick={() => setIsVideoOff(!isVideoOff)}
          className={`w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-lg ${
            isVideoOff ? "bg-rose-500/20 text-rose-500 border border-rose-500/50" : "bg-slate-800 text-white hover:bg-slate-700"
          }`}
        >
          {isVideoOff ? <VideoOff size={24} /> : <Video size={24} />}
        </button>
        
        <button className="w-16 h-14 rounded-full flex items-center justify-center bg-rose-600 hover:bg-rose-700 text-white transition-all shadow-[0_0_15px_rgba(225,29,72,0.4)] ml-4">
          <Phone size={24} className="rotate-[135deg]" />
        </button>
      </div>
    </div>
  );
}
