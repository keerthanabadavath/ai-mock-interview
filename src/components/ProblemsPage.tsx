import React from "react";
import { Search, Filter, Play, CheckCircle, Circle, Lock } from "lucide-react";

export default function ProblemsPage() {
  const problems = [
    { id: 1, title: "Two Sum", difficulty: "Easy", acceptance: "51.1%", status: "solved", topic: "Arrays" },
    { id: 2, title: "Add Two Numbers", difficulty: "Medium", acceptance: "41.3%", status: "attempted", topic: "Linked List" },
    { id: 3, title: "Longest Substring Without Repeating", difficulty: "Medium", acceptance: "34.0%", status: "todo", topic: "String" },
    { id: 4, title: "Median of Two Sorted Arrays", difficulty: "Hard", acceptance: "38.5%", status: "todo", topic: "Binary Search" },
    { id: 5, title: "Longest Palindromic Substring", difficulty: "Medium", acceptance: "33.1%", status: "solved", topic: "String" },
    { id: 6, title: "Regular Expression Matching", difficulty: "Hard", acceptance: "28.4%", status: "locked", topic: "Dynamic Programming" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Problem Set</h1>
          <p className="text-slate-400">Practice your coding skills with our curated list of problems.</p>
        </header>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search problems..." 
              className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
            />
          </div>
          <div className="flex gap-4">
            <button className="bg-slate-900 border border-slate-800 hover:bg-slate-800 px-4 py-2.5 rounded-lg flex items-center gap-2 transition-colors">
              <Filter size={18} className="text-slate-400" />
              <span>Difficulty</span>
            </button>
            <button className="bg-slate-900 border border-slate-800 hover:bg-slate-800 px-4 py-2.5 rounded-lg flex items-center gap-2 transition-colors">
              <Filter size={18} className="text-slate-400" />
              <span>Topics</span>
            </button>
          </div>
        </div>

        {/* Problem List */}
        <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
          <div className="grid grid-cols-12 gap-4 p-4 border-b border-slate-800 font-medium text-slate-400 text-sm">
            <div className="col-span-1">Status</div>
            <div className="col-span-6">Title</div>
            <div className="col-span-2">Acceptance</div>
            <div className="col-span-2">Difficulty</div>
            <div className="col-span-1 text-right">Action</div>
          </div>
          
          <div className="divide-y divide-slate-800/50">
            {problems.map((prob) => (
              <div key={prob.id} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-slate-800/50 transition-colors group">
                <div className="col-span-1 flex justify-center">
                  {prob.status === "solved" && <CheckCircle className="text-emerald-500" size={18} />}
                  {prob.status === "attempted" && <Circle className="text-amber-500 border-t-amber-500" size={18} />}
                  {prob.status === "todo" && <Circle className="text-slate-600" size={18} />}
                  {prob.status === "locked" && <Lock className="text-slate-600" size={16} />}
                </div>
                <div className="col-span-6">
                  <a href="#" className="font-medium text-white hover:text-indigo-400 transition-colors">
                    {prob.id}. {prob.title}
                  </a>
                  <div className="flex gap-2 mt-1">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                      {prob.topic}
                    </span>
                  </div>
                </div>
                <div className="col-span-2 text-slate-400 text-sm">
                  {prob.acceptance}
                </div>
                <div className="col-span-2">
                  <span className={`text-sm ${
                    prob.difficulty === "Easy" ? "text-emerald-400" : 
                    prob.difficulty === "Medium" ? "text-amber-400" : "text-rose-400"
                  }`}>
                    {prob.difficulty}
                  </span>
                </div>
                <div className="col-span-1 flex justify-end">
                  <button className="w-8 h-8 rounded-full bg-indigo-600/10 text-indigo-400 hover:bg-indigo-600 hover:text-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100">
                    <Play size={14} fill="currentColor" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Pagination */}
        <div className="flex justify-center items-center gap-2 mt-8">
          <button className="w-8 h-8 rounded flex items-center justify-center bg-slate-900 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-50">{"<"}</button>
          <button className="w-8 h-8 rounded flex items-center justify-center bg-indigo-600 text-white">1</button>
          <button className="w-8 h-8 rounded flex items-center justify-center bg-slate-900 border border-slate-800 text-slate-400 hover:text-white">2</button>
          <button className="w-8 h-8 rounded flex items-center justify-center bg-slate-900 border border-slate-800 text-slate-400 hover:text-white">3</button>
          <span className="text-slate-500">...</span>
          <button className="w-8 h-8 rounded flex items-center justify-center bg-slate-900 border border-slate-800 text-slate-400 hover:text-white">{">"}</button>
        </div>
      </div>
    </div>
  );
}
