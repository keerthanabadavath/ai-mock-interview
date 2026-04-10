import React, { useState } from "react";
import { Play, RotateCcw, ThumbsUp, ThumbsDown, MessageSquare, ChevronRight, Settings } from "lucide-react";

export default function CodingInterfacePage() {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div className="h-screen bg-[#0f111a] text-slate-300 flex flex-col font-sans overflow-hidden">
      {/* Navbar */}
      <header className="h-14 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4">
          <button className="text-slate-400 hover:text-white transition-colors">
             Problem List
          </button>
          <div className="h-4 w-px bg-slate-700"></div>
          <h1 className="font-semibold text-white">1. Two Sum</h1>
          <span className="text-xs px-2 py-0.5 rounded text-emerald-400 bg-emerald-400/10 font-medium">Easy</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded transition-colors">
            <Settings size={16} />
          </button>
          <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded transition-colors text-sm">
            <Play size={14} fill="currentColor" /> Run
          </button>
          <button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 rounded transition-colors text-sm font-medium shadow-lg shadow-emerald-900/20">
            Submit
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex gap-1 p-1 overflow-hidden">
        
        {/* Left Panel - Description & Discussion */}
        <div className="w-1/3 min-w-[300px] bg-slate-900 rounded-lg flex flex-col border border-slate-800 overflow-hidden">
          <div className="flex bg-slate-900 border-b border-slate-800 p-1 gap-1">
            <TabButton active={activeTab === "description"} onClick={() => setActiveTab("description")}>Description</TabButton>
            <TabButton active={activeTab === "hints"} onClick={() => setActiveTab("hints")}>Hints</TabButton>
            <TabButton active={activeTab === "submissions"} onClick={() => setActiveTab("submissions")}>Submissions</TabButton>
          </div>
          
          <div className="flex-1 overflow-y-auto p-5 prose prose-invert max-w-none">
            <h2 className="text-xl font-bold text-white mb-4">1. Two Sum</h2>
            <p className="text-slate-300">
              Given an array of integers <code>nums</code> and an integer <code>target</code>, return indices of the two numbers such that they add up to <code>target</code>.
            </p>
            <p className="text-slate-300">
              You may assume that each input would have <strong>exactly one solution</strong>, and you may not use the same element twice.
            </p>
            <p className="text-slate-300">
              You can return the answer in any order.
            </p>

            <div className="mt-8">
              <h3 className="text-lg font-semibold text-white mb-2">Example 1:</h3>
              <div className="bg-slate-950 p-4 rounded-md border border-slate-800 font-mono text-sm shadow-inner">
                <p><span className="text-slate-500">Input:</span> nums = [2,7,11,15], target = 9</p>
                <p><span className="text-slate-500">Output:</span> [0,1]</p>
                <p><span className="text-slate-500">Explanation:</span> Because nums[0] + nums[1] == 9, we return [0, 1].</p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold text-white mb-2">Example 2:</h3>
              <div className="bg-slate-950 p-4 rounded-md border border-slate-800 font-mono text-sm shadow-inner">
                <p><span className="text-slate-500">Input:</span> nums = [3,2,4], target = 6</p>
                <p><span className="text-slate-500">Output:</span> [1,2]</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Editor & Console */}
        <div className="flex-1 flex flex-col gap-1 overflow-hidden">
          
          {/* Editor Container */}
          <div className="flex-1 bg-slate-900 rounded-lg flex flex-col border border-slate-800 relative z-0">
            <div className="h-10 bg-slate-900 border-b border-slate-800 flex items-center px-4 justify-between">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 bg-slate-800 px-2 py-1 rounded text-sm text-slate-300 cursor-pointer hover:bg-slate-700">
                  <span>Python 3</span>
                  <ChevronRight size={14} className="rotate-90" />
                </div>
              </div>
              <button className="text-slate-500 hover:text-slate-300 p-1">
                <RotateCcw size={16} />
              </button>
            </div>
            
            {/* Mock Editor */}
            <div className="flex-1 font-mono text-[14px] bg-[#1e1e1e] p-4 overflow-y-auto leading-relaxed text-slate-300">
              <div className="flex">
                <div className="w-8 text-right pr-4 text-slate-600 select-none border-r border-slate-700 mr-4">
                  1<br/>2<br/>3<br/>4<br/>5
                </div>
                <div className="flex-1">
                  <span className="text-pink-400">class</span> <span className="text-emerald-400">Solution</span>:
                  <br/>
                  {"    "}<span className="text-pink-400">def</span> <span className="text-blue-400">twoSum</span>(<span className="text-blue-300">self</span>, <span className="text-blue-300">nums</span>: <span className="text-emerald-300">List</span>[<span className="text-emerald-300">int</span>], <span className="text-blue-300">target</span>: <span className="text-emerald-300">int</span>) <span className="text-pink-400">-&gt;</span> <span className="text-emerald-300">List</span>[<span className="text-emerald-300">int</span>]:
                  <br/>
                  {"        "}<span className="text-slate-500"># Write your code here</span>
                  <br/>
                  {"        "}<span className="text-pink-400">pass</span>
                </div>
              </div>
            </div>
          </div>

          {/* Test Cases / Console */}
          <div className="h-64 bg-slate-900 rounded-lg flex flex-col border border-slate-800 shrink-0">
            <div className="h-10 flex items-center px-2 bg-slate-900 border-b border-slate-800 gap-1">
              <TabButton active={true}>Testcases</TabButton>
              <TabButton active={false}>Test Result</TabButton>
            </div>
            <div className="flex-1 p-4 bg-[#1e1e1e] overflow-y-auto font-mono text-sm text-slate-300">
              <div className="flex gap-2 mb-4">
                <button className="px-3 py-1 bg-slate-700 text-white rounded text-xs transition-colors hover:bg-slate-600">Case 1</button>
                <button className="px-3 py-1 bg-slate-800 text-slate-400 rounded text-xs transition-colors hover:bg-slate-700">Case 2</button>
                <button className="px-3 py-1 bg-slate-800 text-slate-400 rounded text-xs transition-colors hover:bg-slate-700">Case 3</button>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="text-slate-500 text-xs mb-1">nums =</div>
                  <div className="bg-slate-900 px-3 py-2 rounded border border-slate-800">[2,7,11,15]</div>
                </div>
                <div>
                  <div className="text-slate-500 text-xs mb-1">target =</div>
                  <div className="bg-slate-900 px-3 py-2 rounded border border-slate-800">9</div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, children }: { active: boolean, onClick?: () => void, children: React.ReactNode }) {
  return (
    <button 
      onClick={onClick}
      className={`px-4 py-1.5 text-sm rounded transition-colors ${
        active ? "bg-slate-800 text-white shadow-sm" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
      }`}
    >
      {children}
    </button>
  );
}
