'use client';

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth/AuthProvider";
import { getUserSubmissions, getUserInterviews } from "@/lib/supabase/queries";
import { Clock, Target, CheckCircle, ArrowRight, Mic, Play } from "lucide-react";
import type { Submission, Interview } from "@/types";

export default function DashboardPage() {
  const { user } = useAuth();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    async function fetchData() {
      try {
        const [subs, ints] = await Promise.all([
          getUserSubmissions(user!.id),
          getUserInterviews(user!.id),
        ]);
        setSubmissions(subs || []);
        setInterviews(ints || []);
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [user]);

  const solvedCount = submissions.filter((s) => s.result === 'Passed').length;
  const avgScore = interviews.length
    ? Math.round(interviews.reduce((acc, i) => acc + (i.score || 0), 0) / interviews.length)
    : 0;

  return (
    <div className="p-8">
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Welcome back, {user?.user_metadata?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'Developer'}
          </h1>
          <p className="text-slate-400 mt-1">Here&apos;s your interview preparation progress.</p>
        </div>
        <Link
          href="/interview"
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg font-medium transition-all shadow-lg shadow-indigo-500/20 flex items-center gap-2 hover:scale-[1.02]"
        >
          <Mic size={18} />
          Start Interview
        </Link>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Problems Solved"
          value={loading ? "—" : String(solvedCount)}
          icon={<CheckCircle className="text-emerald-400" size={24} />}
          trend={`${submissions.length} total submissions`}
        />
        <StatCard
          title="Mock Interviews"
          value={loading ? "—" : String(interviews.length)}
          icon={<Clock className="text-blue-400" size={24} />}
          trend="All time"
        />
        <StatCard
          title="Avg Interview Score"
          value={loading ? "—" : `${avgScore}%`}
          icon={<Target className="text-indigo-400" size={24} />}
          trend={interviews.length ? `From ${interviews.length} interviews` : 'No interviews yet'}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Submissions */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Recent Submissions</h2>
            <Link href="/problems" className="text-indigo-400 text-sm hover:text-indigo-300 flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-16 rounded-lg animate-shimmer bg-slate-800/30" />
              ))}
            </div>
          ) : submissions.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <Play size={32} className="mx-auto mb-3 opacity-40" />
              <p>No submissions yet. Start solving problems!</p>
              <Link href="/problems" className="text-indigo-400 text-sm mt-2 inline-block hover:text-indigo-300">
                Browse Problems →
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {submissions.slice(0, 5).map((sub) => (
                <div key={sub.id} className="flex items-center justify-between p-4 rounded-lg bg-slate-800/30 hover:bg-slate-800/60 transition-colors border border-slate-800/50">
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-2 rounded-full ${
                      sub.result === 'Passed' ? 'bg-emerald-500' :
                      sub.result === 'Failed' ? 'bg-rose-500' :
                      'bg-amber-500'
                    }`} />
                    <div>
                      <h3 className="font-medium text-sm">{sub.problems?.title || 'Unknown Problem'}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {sub.language} • {sub.result} • {sub.execution_time ? `${sub.execution_time}ms` : '—'}
                      </p>
                    </div>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    sub.result === 'Passed' ? 'bg-emerald-500/10 text-emerald-400' :
                    sub.result === 'Failed' ? 'bg-rose-500/10 text-rose-400' :
                    'bg-amber-500/10 text-amber-400'
                  }`}>
                    {sub.result}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-6">Quick Actions</h2>
          <div className="space-y-3">
            <QuickAction
              href="/problems"
              icon={<CheckCircle size={20} className="text-emerald-400" />}
              title="Solve Problems"
              desc="Practice DSA coding challenges"
            />
            <QuickAction
              href="/interview"
              icon={<Mic size={20} className="text-indigo-400" />}
              title="Mock Interview"
              desc="Start a timed interview session"
            />
            <QuickAction
              href="/analytics"
              icon={<Target size={20} className="text-cyan-400" />}
              title="View Analytics"
              desc="Check your performance trends"
            />
            <QuickAction
              href="/leaderboard"
              icon={<Clock size={20} className="text-amber-400" />}
              title="Leaderboard"
              desc="See global rankings"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, trend }: { title: string; value: string; icon: React.ReactNode; trend: string }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-slate-400 font-medium text-sm">{title}</h3>
        <div className="p-2 bg-slate-800/80 rounded-lg">{icon}</div>
      </div>
      <div className="text-3xl font-bold mb-1">{value}</div>
      <div className="text-xs text-slate-500">{trend}</div>
    </div>
  );
}

function QuickAction({ href, icon, title, desc }: { href: string; icon: React.ReactNode; title: string; desc: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-4 p-4 rounded-lg bg-slate-800/30 hover:bg-slate-800/60 border border-slate-800/50 transition-all group"
    >
      <div className="p-2 bg-slate-800 rounded-lg group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div>
        <h3 className="font-medium text-sm">{title}</h3>
        <p className="text-xs text-slate-500">{desc}</p>
      </div>
      <ArrowRight size={14} className="ml-auto text-slate-600 group-hover:text-slate-400 transition-colors" />
    </Link>
  );
}
