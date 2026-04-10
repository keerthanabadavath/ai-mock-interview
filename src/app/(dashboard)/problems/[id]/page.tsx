'use client';

import React, { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Editor from "@monaco-editor/react";
import { Play, RotateCcw, ChevronRight, Send, Sparkles, Loader2, ArrowLeft, CheckCircle, XCircle, AlertTriangle } from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { getProblemById, createSubmission } from "@/lib/supabase/queries";
import { executeCode, getSupportedLanguages } from "@/lib/piston";
import type { Problem } from "@/types";

const STARTER_CODE: Record<string, string> = {
  python: '# Write your solution here\n\ndef solution():\n    pass\n',
  javascript: '// Write your solution here\n\nfunction solution() {\n  \n}\n',
  java: '// Write your solution here\n\npublic class Solution {\n    public static void main(String[] args) {\n        \n    }\n}\n',
  cpp: '// Write your solution here\n\n#include <iostream>\nusing namespace std;\n\nint main() {\n    \n    return 0;\n}\n',
};

export default function ProblemDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const router = useRouter();

  const [problem, setProblem] = useState<Problem | null>(null);
  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState(STARTER_CODE.python);
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'output' | 'feedback'>('description');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [loadingFeedback, setLoadingFeedback] = useState(false);
  const [runResult, setRunResult] = useState<'success' | 'error' | null>(null);

  useEffect(() => {
    if (!id) return;
    getProblemById(id).then(setProblem).catch(console.error);
  }, [id]);

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    setCode(STARTER_CODE[lang] || `// Write your ${lang} solution here\n`);
  };

  const handleRun = useCallback(async () => {
    setRunning(true);
    setActiveTab('output');
    setOutput('Running...');
    setRunResult(null);
    try {
      const result = await executeCode(language, code);
      const out = result.run.output || result.run.stdout || '';
      const err = result.run.stderr || '';
      setOutput(err ? `${out}\n--- STDERR ---\n${err}` : out || 'No output');
      setRunResult(result.run.code === 0 ? 'success' : 'error');
    } catch (err) {
      setOutput(`Execution error: ${err instanceof Error ? err.message : 'Unknown error'}`);
      setRunResult('error');
    } finally {
      setRunning(false);
    }
  }, [language, code]);

  const handleSubmit = useCallback(async () => {
    if (!user || !problem) return;
    setSubmitting(true);
    try {
      const result = await executeCode(language, code);
      const passed = result.run.code === 0;
      const out = result.run.output || result.run.stdout || '';
      setOutput(out || 'No output');
      setRunResult(passed ? 'success' : 'error');
      setActiveTab('output');

      await createSubmission({
        user_id: user.id,
        problem_id: problem.id,
        code,
        language,
        result: passed ? 'Passed' : 'Failed',
        execution_time: 0,
      });
    } catch (err) {
      setOutput(`Submission error: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setSubmitting(false);
    }
  }, [user, problem, language, code]);

  const handleGetFeedback = useCallback(async () => {
    if (!problem) return;
    setLoadingFeedback(true);
    setActiveTab('feedback');
    try {
      const res = await fetch('/api/ai-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          problem: problem.title + ': ' + problem.description,
          result: output,
          language,
        }),
      });
      const data = await res.json();
      setFeedback(data.feedback || 'No feedback available');
    } catch {
      setFeedback('Failed to get AI feedback. Please try again.');
    } finally {
      setLoadingFeedback(false);
    }
  }, [problem, code, output, language]);

  if (!problem) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-950">
        <div className="text-slate-400 animate-pulse">Loading problem...</div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-[#0f111a] text-slate-300 flex flex-col font-sans overflow-hidden">
      {/* Navbar */}
      <header className="h-14 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/problems')}
            className="text-slate-400 hover:text-white transition-colors flex items-center gap-1"
          >
            <ArrowLeft size={16} />
            Problems
          </button>
          <div className="h-4 w-px bg-slate-700" />
          <h1 className="font-semibold text-white text-sm">{problem.title}</h1>
          <span className={`text-xs px-2 py-0.5 rounded font-medium ${
            problem.difficulty === 'Easy' ? 'text-emerald-400 bg-emerald-400/10' :
            problem.difficulty === 'Medium' ? 'text-amber-400 bg-amber-400/10' :
            'text-rose-400 bg-rose-400/10'
          }`}>
            {problem.difficulty}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleRun}
            disabled={running}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded text-sm transition-colors disabled:opacity-50"
          >
            {running ? <Loader2 size={14} className="animate-spin" /> : <Play size={14} fill="currentColor" />}
            Run
          </button>
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-1.5 rounded text-sm font-medium transition-colors shadow-lg shadow-emerald-900/20 disabled:opacity-50"
          >
            {submitting ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
            Submit
          </button>
          <button
            onClick={handleGetFeedback}
            disabled={loadingFeedback}
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white px-3 py-1.5 rounded text-sm transition-colors disabled:opacity-50"
          >
            {loadingFeedback ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
            AI Feedback
          </button>
        </div>
      </header>

      {/* Workspace */}
      <div className="flex-1 flex gap-1 p-1 overflow-hidden">
        {/* Left Panel */}
        <div className="w-2/5 min-w-[300px] bg-slate-900 rounded-lg flex flex-col border border-slate-800 overflow-hidden">
          <div className="flex bg-slate-900 border-b border-slate-800 p-1 gap-1">
            <TabButton active={activeTab === 'description'} onClick={() => setActiveTab('description')}>Description</TabButton>
            <TabButton active={activeTab === 'output'} onClick={() => setActiveTab('output')}>
              Output
              {runResult && (
                <span className="ml-1.5">
                  {runResult === 'success' ? <CheckCircle size={12} className="text-emerald-400 inline" /> : <XCircle size={12} className="text-rose-400 inline" />}
                </span>
              )}
            </TabButton>
            <TabButton active={activeTab === 'feedback'} onClick={() => setActiveTab('feedback')}>
              <Sparkles size={12} className="inline mr-1" />Feedback
            </TabButton>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            {activeTab === 'description' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-4">{problem.title}</h2>
                <div className="flex gap-2 mb-4">
                  {problem.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">{tag}</span>
                  ))}
                </div>
                <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">{problem.description}</p>
              </div>
            )}
            {activeTab === 'output' && (
              <div>
                <h3 className="text-sm font-semibold text-slate-400 mb-3 flex items-center gap-2">
                  {running && <Loader2 size={14} className="animate-spin" />}
                  Execution Output
                </h3>
                <pre className="bg-[#1e1e1e] p-4 rounded-lg border border-slate-800 font-mono text-sm whitespace-pre-wrap text-slate-300 min-h-[200px]">
                  {output || 'Run your code to see output here.'}
                </pre>
              </div>
            )}
            {activeTab === 'feedback' && (
              <div>
                <h3 className="text-sm font-semibold text-slate-400 mb-3 flex items-center gap-2">
                  <Sparkles size={14} className="text-violet-400" />
                  AI Feedback (Gemini)
                </h3>
                {loadingFeedback ? (
                  <div className="flex items-center gap-3 py-8 text-slate-500">
                    <Loader2 className="animate-spin" size={20} />
                    Analyzing your code...
                  </div>
                ) : feedback ? (
                  <div className="bg-[#1e1e1e] p-4 rounded-lg border border-slate-800 text-sm whitespace-pre-wrap text-slate-300 leading-relaxed">
                    {feedback}
                  </div>
                ) : (
                  <div className="text-slate-500 py-8 text-center">
                    <Sparkles size={24} className="mx-auto mb-2 opacity-40" />
                    Click &quot;AI Feedback&quot; to get Gemini analysis of your code.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Editor */}
        <div className="flex-1 bg-slate-900 rounded-lg flex flex-col border border-slate-800 overflow-hidden">
          <div className="h-10 bg-slate-900 border-b border-slate-800 flex items-center px-4 justify-between">
            <div className="flex items-center gap-2">
              <select
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="bg-slate-800 px-3 py-1 rounded text-sm text-slate-300 cursor-pointer hover:bg-slate-700 border-none outline-none"
              >
                {getSupportedLanguages().map((lang) => (
                  <option key={lang} value={lang}>{lang.charAt(0).toUpperCase() + lang.slice(1)}</option>
                ))}
              </select>
            </div>
            <button
              onClick={() => setCode(STARTER_CODE[language] || '')}
              className="text-slate-500 hover:text-slate-300 p-1"
              title="Reset code"
            >
              <RotateCcw size={16} />
            </button>
          </div>

          <div className="flex-1">
            <Editor
              height="100%"
              language={language === 'cpp' ? 'cpp' : language}
              theme="vs-dark"
              value={code}
              onChange={(val) => setCode(val || '')}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                lineNumbers: 'on',
                scrollBeyondLastLine: false,
                padding: { top: 12 },
                suggestOnTriggerCharacters: true,
                formatOnPaste: true,
                wordWrap: 'on',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, children }: { active: boolean; onClick?: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-1.5 text-sm rounded transition-colors flex items-center ${
        active ? "bg-slate-800 text-white shadow-sm" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
      }`}
    >
      {children}
    </button>
  );
}
