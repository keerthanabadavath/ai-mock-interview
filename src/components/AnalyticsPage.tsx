import React from "react";
import { BarChart, LineChart as ChartLine, Info, Brain, Code as CodeIcon, Clock, Award, ChevronDown } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 mb-2">Performance Analytics</h1>
            <p className="text-slate-400">Detailed insights into your interview readiness.</p>
          </div>
          <button className="flex items-center gap-2 bg-slate-900 border border-slate-700 hover:bg-slate-800 px-4 py-2 rounded-lg text-sm transition-colors">
            Last 30 Days <ChevronDown size={14} />
          </button>
        </header>

        {/* Top KPIs Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <KpiCard title="Overall Score" value="86/100" metric="+5 from last month" icon={<Award className="text-yellow-400" />} />
          <KpiCard title="Mock Interviews" value="12" metric="This month" icon={<ChartLine className="text-indigo-400" />} />
          <KpiCard title="Avg. Complexity" value="O(N log N)" metric="Time complexity" icon={<CodeIcon className="text-emerald-400" />} />
          <KpiCard title="Communication" value="92%" metric="Speech clarity score" icon={<Brain className="text-cyan-400" />} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Chart Area */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">Score Progression</h2>
              </div>
              
              {/* Mock Area Chart */}
              <div className="h-64 mt-4 relative flex items-end">
                {/* Y-axis */}
                <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-slate-500 py-2">
                  <span>100</span><span>75</span><span>50</span><span>25</span><span>0</span>
                </div>
                {/* Chart body */}
                <div className="ml-8 flex-1 h-full flex items-end gap-2 relative">
                  {/* Mock grid lines */}
                  <div className="absolute inset-0 flex flex-col justify-between w-full pointer-events-none">
                    <div className="border-b border-slate-800 w-full h-[25%]"></div>
                    <div className="border-b border-slate-800 w-full h-[25%]"></div>
                    <div className="border-b border-slate-800 w-full h-[25%]"></div>
                    <div className="border-b border-slate-800 w-full h-[25%]"></div>
                  </div>
                  
                  {/* Bars */}
                  {[65, 68, 72, 70, 75, 82, 80, 85, 88, 86, 90, 92].map((val, i) => (
                    <div key={i} className="flex-1 flex flex-col justify-end group">
                      <div className="w-full bg-indigo-500/80 hover:bg-indigo-400 rounded-t-sm transition-all relative" style={{ height: `${val}%` }}>
                        <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-xs px-2 py-1 rounded shadow-lg transition-opacity whitespace-nowrap">
                          Score: {val}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* X-axis */}
              <div className="ml-8 mt-2 flex justify-between text-xs text-slate-500">
                <span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span>
              </div>
            </div>

            {/* Rubric Breakdown */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-6">Skill Breakdown</h2>
              <div className="space-y-5">
                <SkillBar name="Data Structures" score={94} color="bg-emerald-500" />
                <SkillBar name="Algorithms" score={82} color="bg-indigo-500" />
                <SkillBar name="System Design" score={68} color="bg-amber-500" />
                <SkillBar name="Behavioral" score={88} color="bg-cyan-500" />
              </div>
            </div>
          </div>

          {/* Sidebar / Detailed Analysis */}
          <div className="space-y-8">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Info size={18} className="text-indigo-400" /> Areas for Improvement
              </h2>
              <ul className="space-y-4">
                <li className="flex gap-3 items-start">
                  <div className="mt-0.5 min-w-2 w-2 h-2 rounded-full bg-rose-500"></div>
                  <div>
                    <span className="font-medium text-slate-200 block text-sm">System Design Scalability</span>
                    <span className="text-xs text-slate-400 mt-1 block">You often neglect to discuss cache invalidation strategies during high-scale scenarios.</span>
                  </div>
                </li>
                <li className="flex gap-3 items-start">
                  <div className="mt-0.5 min-w-2 w-2 h-2 rounded-full bg-amber-500"></div>
                  <div>
                    <span className="font-medium text-slate-200 block text-sm">Dynamic Programming</span>
                    <span className="text-xs text-slate-400 mt-1 block">Your time complexity is optimal, but space complexity is frequently O(N) when O(1) is possible.</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-indigo-900/50 to-slate-900 border border-indigo-500/20 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute -right-4 -top-4 opacity-10">
                <Brain size={120} />
              </div>
              <h2 className="text-lg font-bold text-white mb-2 relative z-10">AI Readiness Prediction</h2>
              <div className="text-5xl font-bold text-white my-4 relative z-10">
                85<span className="text-xl text-indigo-400">%</span>
              </div>
              <p className="text-sm text-slate-300 relative z-10">
                Based on your recent performance, you have a high probability of passing L4/SDE2 technical interviews at top-tier companies.
              </p>
              <button className="mt-6 w-full bg-indigo-600 hover:bg-indigo-500 text-white py-2 rounded-lg text-sm font-medium transition-colors relative z-10 shadow-[0_0_20px_rgba(79,70,229,0.3)]">
                View Company Specific Prep
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ title, value, metric, icon }: { title: string, value: string, metric: string, icon: React.ReactNode }) {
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

function SkillBar({ name, score, color }: { name: string, score: number, color: string }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium text-sm text-slate-300">{name}</span>
        <span className="text-sm font-bold">{score}/100</span>
      </div>
      <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${score}%` }}></div>
      </div>
    </div>
  );
}
