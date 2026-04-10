'use client';

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Search, Filter, Play, CheckCircle, Circle } from "lucide-react";
import { getProblems } from "@/lib/supabase/queries";
import type { Problem } from "@/types";

export default function ProblemsPage() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('All');

  useEffect(() => {
    async function fetchProblems() {
      try {
        const data = await getProblems();
        setProblems(data || []);
      } catch (err) {
        console.error('Failed to load problems:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchProblems();
  }, []);

  const filtered = problems.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchesDifficulty = difficultyFilter === 'All' || p.difficulty === difficultyFilter;
    return matchesSearch && matchesDifficulty;
  });

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Problem Set</h1>
          <p className="text-slate-400">Practice your coding skills with curated DSA problems.</p>
        </header>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input
              type="text"
              placeholder="Search problems or topics..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors placeholder:text-slate-600"
            />
          </div>
          <div className="flex gap-2">
            {['All', 'Easy', 'Medium', 'Hard'].map((diff) => (
              <button
                key={diff}
                onClick={() => setDifficultyFilter(diff)}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  difficultyFilter === diff
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>

        {/* Problem List */}
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-20 rounded-xl animate-shimmer bg-slate-900/50 border border-slate-800" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-500">
            <Filter size={40} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg">No problems found</p>
            <p className="text-sm mt-1">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-12 gap-4 p-4 border-b border-slate-800 font-medium text-slate-500 text-xs uppercase tracking-wider">
              <div className="col-span-1">#</div>
              <div className="col-span-6">Title</div>
              <div className="col-span-2">Topics</div>
              <div className="col-span-2">Difficulty</div>
              <div className="col-span-1 text-right">Solve</div>
            </div>

            <div className="divide-y divide-slate-800/50">
              {filtered.map((prob, idx) => (
                <Link
                  key={prob.id}
                  href={`/problems/${prob.id}`}
                  className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-slate-800/40 transition-colors group"
                >
                  <div className="col-span-1 text-slate-500 text-sm">{idx + 1}</div>
                  <div className="col-span-6">
                    <span className="font-medium text-white group-hover:text-indigo-400 transition-colors">
                      {prob.title}
                    </span>
                  </div>
                  <div className="col-span-2 flex flex-wrap gap-1">
                    {prob.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="col-span-2">
                    <span className={`text-sm font-medium ${
                      prob.difficulty === 'Easy' ? 'text-emerald-400' :
                      prob.difficulty === 'Medium' ? 'text-amber-400' : 'text-rose-400'
                    }`}>
                      {prob.difficulty}
                    </span>
                  </div>
                  <div className="col-span-1 flex justify-end">
                    <div className="w-8 h-8 rounded-full bg-indigo-600/10 text-indigo-400 hover:bg-indigo-600 hover:text-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100">
                      <Play size={14} fill="currentColor" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
