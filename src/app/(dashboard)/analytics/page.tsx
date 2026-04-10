'use client';

import React, { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { getUserSubmissions, getUserInterviews, getUserAnalytics } from "@/lib/supabase/queries";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from "recharts";
import { Award, Brain, Code, Clock, Info, ChevronDown, TrendingUp } from "lucide-react";

const COLORS = ['#818cf8', '#34d399', '#fbbf24', '#f87171', '#22d3ee', '#a78bfa'];

export default function AnalyticsPage() {
  const { user } = useAuth();
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [interviews, setInterviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    async function load() {
      try {
        const [subs, ints] = await Promise.all([
          getUserSubmissions(user!.id),
          getUserInterviews(user!.id),
        ]);
        setSubmissions(subs || []);
        setInterviews(ints || []);
      } catch (err) {
        console.error('Failed to load analytics:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  // Compute analytics from submissions
  const totalSubs = submissions.length;
  const passed = submissions.filter((s) => s.result === 'Passed').length;
  const failed = submissions.filter((s) => s.result === 'Failed').length;
  const accuracy = totalSubs ? Math.round((passed / totalSubs) * 100) : 0;
  const avgScore = interviews.length
    ? Math.round(interviews.reduce((acc: number, i: any) => acc + (i.score || 0), 0) / interviews.length)
    : 0;

  // Build chart data
  const scoreData = interviews.slice(0, 12).reverse().map((int: any, idx: number) => ({
    name: `#${idx + 1}`,
    score: int.score || 0,
  }));

  const resultsPieData = [
    { name: 'Passed', value: passed },
    { name: 'Failed', value: failed },
    { name: 'Other', value: totalSubs - passed - failed },
  ].filter((d) => d.value > 0);

  // Language breakdown
  const langMap: Record<string, number> = {};
  submissions.forEach((s) => {
    langMap[s.language] = (langMap[s.language] || 0) + 1;
  });
  const langData = Object.entries(langMap).map(([lang, count]) => ({ name: lang, value: count }));

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 mb-2">
              Performance Analytics
            </h1>
            <p className="text-slate-400">Detailed insights into your interview readiness.</p>
          </div>
        </header>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <KpiCard title="Overall Accuracy" value={`${accuracy}%`} metric={`${passed} passed of ${totalSubs}`} icon={<Award className="text-yellow-400" />} />
          <KpiCard title="Mock Interviews" value={String(interviews.length)} metric="All time" icon={<TrendingUp className="text-indigo-400" />} />
          <KpiCard title="Avg Interview Score" value={`${avgScore}%`} metric={`From ${interviews.length} interviews`} icon={<Code className="text-emerald-400" />} />
          <KpiCard title="Total Submissions" value={String(totalSubs)} metric="All languages" icon={<Brain className="text-cyan-400" />} />
        </div>

        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-80 rounded-2xl animate-shimmer bg-slate-900/50 border border-slate-800" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Interview Score Progression */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white mb-6">Interview Score Progression</h2>
              {scoreData.length > 0 ? (
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={scoreData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#64748b', fontSize: 12 }} domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                      labelStyle={{ color: '#94a3b8' }}
                    />
                    <Bar dataKey="score" fill="#818cf8" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <EmptyChart message="Complete mock interviews to see score trends" />
              )}
            </div>

            {/* Submission Results Pie */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white mb-6">Submission Results</h2>
              {resultsPieData.length > 0 ? (
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={resultsPieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                      {resultsPieData.map((_, idx) => (
                        <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <EmptyChart message="Submit solutions to see result breakdown" />
              )}
              <div className="flex justify-center gap-6 mt-2">
                {resultsPieData.map((d, idx) => (
                  <div key={d.name} className="flex items-center gap-2 text-sm text-slate-400">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx] }} />
                    {d.name} ({d.value})
                  </div>
                ))}
              </div>
            </div>

            {/* Language Breakdown */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white mb-6">Languages Used</h2>
              {langData.length > 0 ? (
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={langData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis type="number" tick={{ fill: '#64748b', fontSize: 12 }} />
                    <YAxis dataKey="name" type="category" tick={{ fill: '#94a3b8', fontSize: 12 }} width={80} />
                    <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }} />
                    <Bar dataKey="value" fill="#34d399" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <EmptyChart message="Submit code in different languages to see breakdown" />
              )}
            </div>

            {/* AI Readiness */}
            <div className="bg-gradient-to-br from-indigo-900/30 to-slate-900 border border-indigo-500/20 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute -right-4 -top-4 opacity-10">
                <Brain size={120} />
              </div>
              <h2 className="text-lg font-bold text-white mb-2 relative z-10">AI Interview Readiness</h2>
              <div className="text-6xl font-bold text-white my-6 relative z-10">
                {accuracy}<span className="text-xl text-indigo-400">%</span>
              </div>
              <p className="text-sm text-slate-300 relative z-10 mb-6">
                {accuracy >= 80
                  ? 'Great progress! You are well-prepared for technical interviews.'
                  : accuracy >= 50
                  ? 'Good start! Keep practicing to improve your scores.'
                  : 'Keep going! Regular practice will significantly improve your performance.'}
              </p>
              <div className="h-3 bg-slate-800 rounded-full overflow-hidden relative z-10">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all duration-1000"
                  style={{ width: `${accuracy}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function KpiCard({ title, value, metric, icon }: { title: string; value: string; metric: string; icon: React.ReactNode }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-slate-400 font-medium text-sm">{title}</h3>
        <div className="p-2 bg-slate-800/50 rounded-lg">{icon}</div>
      </div>
      <div className="text-3xl font-bold text-white mb-1">{value}</div>
      <div className="text-xs text-slate-500">{metric}</div>
    </div>
  );
}

function EmptyChart({ message }: { message: string }) {
  return (
    <div className="h-[250px] flex items-center justify-center text-slate-600 text-sm">
      <div className="text-center">
        <Info size={24} className="mx-auto mb-2 opacity-40" />
        <p>{message}</p>
      </div>
    </div>
  );
}
