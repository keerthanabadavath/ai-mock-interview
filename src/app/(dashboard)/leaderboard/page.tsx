'use client';

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { Trophy, Medal, Award, Crown, TrendingUp, Star } from "lucide-react";

interface LeaderboardEntry {
  user_id: string;
  email: string;
  name: string;
  avatar_url: string | null;
  total_score: number;
  problems_solved: number;
  interviews_done: number;
}

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLeaderboard() {
      try {
        // Fetch all users with their submission counts + interview scores
        const { data: users } = await supabase.from('users').select('*');
        if (!users) { setLoading(false); return; }

        const leaderboard: LeaderboardEntry[] = [];
        for (const user of users) {
          const { count: subCount } = await supabase
            .from('submissions')
            .select('*', { count: 'exact', head: true })
            .eq('user_id', user.id)
            .eq('result', 'Passed');

          const { data: interviews } = await supabase
            .from('interviews')
            .select('score')
            .eq('user_id', user.id);

          const avgScore = interviews?.length
            ? Math.round(interviews.reduce((acc, i) => acc + (i.score || 0), 0) / interviews.length)
            : 0;

          leaderboard.push({
            user_id: user.id,
            email: user.email,
            name: user.name || user.email?.split('@')[0] || 'Anonymous',
            avatar_url: user.avatar_url,
            total_score: avgScore + (subCount || 0) * 5,
            problems_solved: subCount || 0,
            interviews_done: interviews?.length || 0,
          });
        }

        leaderboard.sort((a, b) => b.total_score - a.total_score);
        setEntries(leaderboard);
      } catch (err) {
        console.error('Failed to load leaderboard:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchLeaderboard();
  }, []);

  const getRankIcon = (rank: number) => {
    if (rank === 0) return <Crown size={20} className="text-yellow-400" />;
    if (rank === 1) return <Medal size={20} className="text-slate-300" />;
    if (rank === 2) return <Award size={20} className="text-amber-600" />;
    return <span className="text-slate-500 font-mono text-sm w-5 text-center">{rank + 1}</span>;
  };

  return (
    <div className="p-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Trophy className="text-yellow-400" />
            Leaderboard
          </h1>
          <p className="text-slate-400">Global rankings based on problems solved and interview scores.</p>
        </header>

        {/* Top 3 Podium */}
        {entries.length >= 3 && (
          <div className="grid grid-cols-3 gap-4 mb-8">
            {/* 2nd place */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center mt-8">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-slate-400 to-slate-600 flex items-center justify-center mx-auto mb-3 shadow-lg text-2xl">
                🥈
              </div>
              <h3 className="font-bold text-white truncate">{entries[1].name}</h3>
              <p className="text-2xl font-bold text-slate-300 mt-1">{entries[1].total_score}</p>
              <p className="text-xs text-slate-500 mt-1">{entries[1].problems_solved} solved</p>
            </div>
            {/* 1st place */}
            <div className="bg-gradient-to-br from-yellow-900/20 to-slate-900 border border-yellow-500/20 rounded-2xl p-6 text-center relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <Crown size={28} className="text-yellow-400" />
              </div>
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center mx-auto mb-3 shadow-xl shadow-yellow-500/20 text-3xl mt-4">
                🥇
              </div>
              <h3 className="font-bold text-white text-lg truncate">{entries[0].name}</h3>
              <p className="text-3xl font-bold text-yellow-400 mt-1">{entries[0].total_score}</p>
              <p className="text-xs text-slate-400 mt-1">{entries[0].problems_solved} solved • {entries[0].interviews_done} interviews</p>
            </div>
            {/* 3rd place */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center mt-8">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center mx-auto mb-3 shadow-lg text-2xl">
                🥉
              </div>
              <h3 className="font-bold text-white truncate">{entries[2].name}</h3>
              <p className="text-2xl font-bold text-amber-400 mt-1">{entries[2].total_score}</p>
              <p className="text-xs text-slate-500 mt-1">{entries[2].problems_solved} solved</p>
            </div>
          </div>
        )}

        {/* Full Ranking Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <div className="grid grid-cols-12 gap-4 p-4 border-b border-slate-800 text-xs font-medium text-slate-500 uppercase tracking-wider">
            <div className="col-span-1">Rank</div>
            <div className="col-span-5">User</div>
            <div className="col-span-2 text-center">Problems</div>
            <div className="col-span-2 text-center">Interviews</div>
            <div className="col-span-2 text-right">Score</div>
          </div>

          {loading ? (
            <div className="p-8 space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-12 rounded animate-shimmer bg-slate-800/30" />
              ))}
            </div>
          ) : entries.length === 0 ? (
            <div className="p-12 text-center text-slate-500">
              <Star size={32} className="mx-auto mb-3 opacity-30" />
              <p>No users yet. Be the first!</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-800/50">
              {entries.map((entry, idx) => (
                <div key={entry.user_id} className={`grid grid-cols-12 gap-4 p-4 items-center transition-colors hover:bg-slate-800/30 ${idx < 3 ? 'bg-slate-800/10' : ''}`}>
                  <div className="col-span-1 flex items-center justify-center">
                    {getRankIcon(idx)}
                  </div>
                  <div className="col-span-5 flex items-center gap-3">
                    {entry.avatar_url ? (
                      <img src={entry.avatar_url} alt="" className="w-8 h-8 rounded-full" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold">
                        {entry.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <span className="font-medium text-white text-sm">{entry.name}</span>
                    </div>
                  </div>
                  <div className="col-span-2 text-center text-sm text-slate-400">{entry.problems_solved}</div>
                  <div className="col-span-2 text-center text-sm text-slate-400">{entry.interviews_done}</div>
                  <div className="col-span-2 text-right">
                    <span className="font-bold text-white">{entry.total_score}</span>
                    <span className="text-xs text-slate-500 ml-1">pts</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
