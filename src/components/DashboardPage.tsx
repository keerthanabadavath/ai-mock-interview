import React from "react";
import { LayoutDashboard, List, Activity, Settings, UserCircle, LogOut, Clock, Target, CheckCircle } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 bg-slate-900/50 p-4 flex flex-col hidden md:flex">
        <div className="font-bold text-xl mb-8 flex items-center gap-2 px-2">
          <div className="w-8 h-8 rounded bg-indigo-600" /> MockAI
        </div>
        <nav className="flex-1 space-y-2">
          <NavItem icon={<LayoutDashboard size={20} />} label="Overview" active />
          <NavItem icon={<List size={20} />} label="Problems" />
          <NavItem icon={<Activity size={20} />} label="Analytics" />
          <NavItem icon={<Settings size={20} />} label="Settings" />
        </nav>
        <div className="border-t border-slate-800 pt-4 mt-auto">
          <NavItem icon={<UserCircle size={20} />} label="Profile" />
          <NavItem icon={<LogOut size={20} />} label="Sign Out" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">Welcome back, Developer</h1>
            <p className="text-slate-400 mt-1">Here is your interview preparation progress.</p>
          </div>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-indigo-500/20">
            Start New Interview
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard title="Problems Solved" value="124" icon={<CheckCircle className="text-emerald-400" size={24} />} trend="+12 this week" />
          <StatCard title="Hours Practiced" value="38.5" icon={<Clock className="text-blue-400" size={24} />} trend="+4.5 this week" />
          <StatCard title="Avg Score" value="88%" icon={<Target className="text-indigo-400" size={24} />} trend="+2% this week" />
        </div>

        {/* Recent Activity & Upcoming */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Recent Mock Interviews</h2>
              <button className="text-indigo-400 text-sm hover:text-indigo-300">View All</button>
            </div>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors border border-slate-700/50">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
                      <Target size={20} className="text-slate-300" />
                    </div>
                    <div>
                      <h3 className="font-medium">System Design - URL Shortener</h3>
                      <p className="text-sm text-slate-400">2 days ago • Score: 92%</p>
                    </div>
                  </div>
                  <button className="text-slate-300 bg-slate-700/50 hover:bg-slate-700 px-3 py-1.5 rounded-md text-sm transition-colors">
                    Review
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-6">Suggested Focus</h2>
            <div className="space-y-4">
              <FocusItem topic="Dynamic Programming" level="Advanced" progress={45} color="bg-rose-500" />
              <FocusItem topic="System Design" level="Intermediate" progress={72} color="bg-indigo-500" />
              <FocusItem topic="Graph Algorithms" level="Advanced" progress={30} color="bg-orange-500" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <a href="#" className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${active ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/20" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}>
      {icon}
      <span className="font-medium">{label}</span>
    </a>
  );
}

function StatCard({ title, value, icon, trend }: { title: string, value: string, icon: React.ReactNode, trend: string }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-slate-400 font-medium">{title}</h3>
        <div className="p-2 bg-slate-800 rounded-lg">{icon}</div>
      </div>
      <div className="text-3xl font-bold mb-2">{value}</div>
      <div className="text-sm text-slate-500">{trend}</div>
    </div>
  );
}

function FocusItem({ topic, level, progress, color }: { topic: string, level: string, progress: number, color: string }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="font-medium text-sm">{topic}</span>
        <span className="text-xs text-slate-400">{level}</span>
      </div>
      <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
