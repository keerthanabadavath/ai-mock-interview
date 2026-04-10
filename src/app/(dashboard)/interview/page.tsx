'use client';

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth/AuthProvider";
import { saveInterviewResult } from "@/lib/supabase/queries";
import {
  Mic, MicOff, Volume2, VolumeX, Play, ArrowRight,
  CheckCircle, XCircle, Clock, Brain, Code,
  Loader2, Sparkles, ChevronRight
} from "lucide-react";

// MCQ Questions (inline generated)
const MCQ_QUESTIONS = [
  { id: '1', question: 'What is the time complexity of binary search?', options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], correct_answer: 1, topic: 'Algorithms', difficulty: 'Easy' as const },
  { id: '2', question: 'Which data structure uses LIFO principle?', options: ['Queue', 'Array', 'Stack', 'Linked List'], correct_answer: 2, topic: 'Data Structures', difficulty: 'Easy' as const },
  { id: '3', question: 'What is the worst-case time complexity of quicksort?', options: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'], correct_answer: 2, topic: 'Algorithms', difficulty: 'Medium' as const },
  { id: '4', question: 'Which traversal visits root, left, right?', options: ['Inorder', 'Preorder', 'Postorder', 'Level-order'], correct_answer: 1, topic: 'Trees', difficulty: 'Easy' as const },
  { id: '5', question: 'What is the space complexity of merge sort?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correct_answer: 2, topic: 'Algorithms', difficulty: 'Medium' as const },
  { id: '6', question: 'Which algorithm finds shortest path in weighted graph?', options: ['BFS', 'DFS', 'Dijkstra', 'Topological Sort'], correct_answer: 2, topic: 'Graphs', difficulty: 'Medium' as const },
  { id: '7', question: 'What is a collision in hash tables?', options: ['When hash table is full', 'When two keys map to same index', 'When key is null', 'When value overflows'], correct_answer: 1, topic: 'Hash Table', difficulty: 'Easy' as const },
  { id: '8', question: 'Which of these is NOT a stable sorting algorithm?', options: ['Merge Sort', 'Bubble Sort', 'Quick Sort', 'Insertion Sort'], correct_answer: 2, topic: 'Algorithms', difficulty: 'Medium' as const },
  { id: '9', question: 'What is the amortized time complexity of dynamic array insertion?', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], correct_answer: 1, topic: 'Data Structures', difficulty: 'Hard' as const },
  { id: '10', question: 'Which pattern does KMP algorithm use?', options: ['Divide and conquer', 'Greedy', 'Prefix function', 'Dynamic programming'], correct_answer: 2, topic: 'String', difficulty: 'Hard' as const },
];

const VOICE_QUESTIONS = [
  "Tell me about yourself and your experience with programming.",
  "Explain the difference between a stack and a queue. When would you use each?",
  "What is the significance of Big-O notation? Give an example.",
  "Describe a challenging coding problem you solved recently. What was your approach?",
  "How would you design a URL shortener service?",
];

type Round = 'setup' | 'mcq' | 'voice' | 'results';

export default function InterviewPage() {
  const { user } = useAuth();
  const [round, setRound] = useState<Round>('setup');
  const [difficulty, setDifficulty] = useState<string>('Medium');
  const [mcqIndex, setMcqIndex] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState<number[]>([]);
  const [mcqScore, setMcqScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [voiceIndex, setVoiceIndex] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [voiceAnswers, setVoiceAnswers] = useState<string[]>([]);
  const [voiceFeedback, setVoiceFeedback] = useState<string>('');
  const [totalScore, setTotalScore] = useState(0);
  const [saving, setSaving] = useState(false);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const recognitionRef = useRef<any>(null);

  // Timer logic
  useEffect(() => {
    if (timeLeft <= 0 && round === 'mcq') {
      handleMCQSubmit(-1);
    }
    if (timeLeft > 0) {
      timerRef.current = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    }
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [timeLeft, round]);

  const startInterview = () => {
    setStartedAt(Date.now());
    setRound('mcq');
    setMcqIndex(0);
    setMcqAnswers([]);
    setTimeLeft(30);
  };

  const handleMCQSubmit = (answer: number) => {
    const currentQ = MCQ_QUESTIONS[mcqIndex];
    const isCorrect = answer === currentQ.correct_answer;
    const newAnswers = [...mcqAnswers, answer];
    setMcqAnswers(newAnswers);

    if (isCorrect) setMcqScore((s) => s + 1);

    if (mcqIndex < 4) { // 5 MCQ questions
      setMcqIndex((i) => i + 1);
      setTimeLeft(30);
    } else {
      // Move to voice round
      setRound('voice');
      setVoiceIndex(0);
    }
  };

  // TTS - Browser SpeechSynthesis
  const speakQuestion = useCallback((text: string) => {
    if (!('speechSynthesis' in window)) return;
    setIsSpeaking(true);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }, []);

  // STT - Browser SpeechRecognition
  const startListening = useCallback(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setTranscript('Speech recognition not supported in this browser. Please use Chrome or Edge.');
      return;
    }
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch { /* ignore */ }
      recognitionRef.current = null;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: any) => {
      let finalTranscript = '';
      for (let i = 0; i < event.results.length; i++) {
        finalTranscript += event.results[i][0].transcript;
      }
      setTranscript(finalTranscript);
    };
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);

    recognition.start();
    recognitionRef.current = recognition;
    setIsListening(true);
    setTranscript('');
  }, []);

  const stopListening = useCallback(() => {
    try {
      recognitionRef.current?.stop?.();
    } catch {
      // ignore
    } finally {
      recognitionRef.current = null;
      setIsListening(false);
    }
  }, []);

  function scoreVoiceAnswer(answer: string) {
    const text = (answer || '').trim();
    if (!text) return { score: 0, notes: ['No answer captured.'] as string[] };

    const words = text.split(/\s+/).filter(Boolean);
    const lenScore = Math.min(40, Math.round((words.length / 60) * 40)); // ~60 words => 40 pts
    const structureSignals = ['first', 'second', 'because', 'therefore', 'tradeoff', 'example', 'complexity', 'edge', 'assumption'];
    const hasStructure = structureSignals.some((k) => text.toLowerCase().includes(k)) ? 20 : 0;
    const hasClarity = text.includes('.') || text.includes(',') ? 10 : 0;
    const hasSpecifics = /\b(for example|e\.g\.|such as)\b/i.test(text) ? 10 : 0;

    const score = Math.min(80, lenScore + hasStructure + hasClarity + hasSpecifics); // cap at 80; overall includes MCQ
    const notes: string[] = [];
    if (words.length < 25) notes.push('Try answering with a bit more detail (aim 30–90 words).');
    if (!hasStructure) notes.push('Add structure: definition → example → trade-offs.');
    if (!hasSpecifics) notes.push('Include a concrete example to demonstrate understanding.');
    if (!notes.length) notes.push('Good clarity and depth for a verbal answer.');
    return { score, notes };
  }

  const submitVoiceAnswer = async () => {
    if (isListening) stopListening();
    const newAnswers = [...voiceAnswers, transcript];
    setVoiceAnswers(newAnswers);

    if (voiceIndex < 2) { // 3 voice questions
      setVoiceIndex((i) => i + 1);
      setTranscript('');
    } else {
      // Calculate results
      setRound('results');
      const mcqPercent = Math.round((mcqScore / 5) * 100);
      const voiceScores = newAnswers.map((a) => scoreVoiceAnswer(a).score);
      const voiceAvg = voiceScores.length ? Math.round(voiceScores.reduce((acc, s) => acc + s, 0) / voiceScores.length) : 0;
      const total = Math.round((mcqPercent + voiceAvg) / 2);
      setTotalScore(total);

      const perAnswerFeedback = newAnswers
        .map((a, idx) => {
          const s = scoreVoiceAnswer(a);
          return `Q${idx + 1}: ${s.score}/80\n- ${s.notes.join('\n- ')}`;
        })
        .join('\n\n');
      setVoiceFeedback(`Voice round (free evaluation)\n\n${perAnswerFeedback}`);

      // Save to DB
      if (user) {
        setSaving(true);
        try {
          const durationSec = startedAt ? Math.max(0, Math.round((Date.now() - startedAt) / 1000)) : 0;
          await saveInterviewResult({
            user_id: user.id,
            score: total,
            feedback: `MCQ: ${mcqScore}/5 (${mcqPercent}%).\n\n${voiceFeedback || 'Voice round completed.'}`,
            duration: durationSec,
          });
        } catch (err) {
          console.error('Failed to save interview:', err);
        } finally {
          setSaving(false);
        }
      }
    }
  };

  // ========== SETUP SCREEN ==========
  if (round === 'setup') {
    return (
      <div className="p-8 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2">Mock Interview</h1>
        <p className="text-slate-400 mb-10">Simulate a real technical interview with MCQ and voice rounds.</p>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-white mb-6">Configure Your Interview</h2>

          <div className="mb-8">
            <label className="block text-sm font-medium text-slate-400 mb-3">Difficulty</label>
            <div className="flex gap-3">
              {['Easy', 'Medium', 'Hard'].map((d) => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all ${
                    difficulty === d
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-sm font-medium text-slate-400 mb-3">Interview Rounds</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
                <div className="flex items-center gap-3 mb-2">
                  <Brain size={20} className="text-indigo-400" />
                  <span className="font-medium text-white">MCQ Round</span>
                </div>
                <p className="text-xs text-slate-400">5 technical questions • 30s each</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
                <div className="flex items-center gap-3 mb-2">
                  <Mic size={20} className="text-cyan-400" />
                  <span className="font-medium text-white">Voice Round</span>
                </div>
                <p className="text-xs text-slate-400">3 verbal questions • AI evaluation</p>
              </div>
            </div>
          </div>

          <button
            onClick={startInterview}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-xl font-medium transition-all shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 hover:scale-[1.01]"
          >
            <Play size={20} /> Start Mock Interview
          </button>
        </div>
      </div>
    );
  }

  // ========== MCQ ROUND ==========
  if (round === 'mcq') {
    const currentQ = MCQ_QUESTIONS[mcqIndex];
    return (
      <div className="p-8 max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-bold text-white">MCQ Round</h2>
            <p className="text-slate-400 text-sm">Question {mcqIndex + 1} of 5</p>
          </div>
          <div className={`text-2xl font-mono font-bold ${timeLeft <= 10 ? 'text-rose-400' : 'text-white'}`}>
            <Clock size={20} className="inline mr-2" />
            {timeLeft}s
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-1.5 bg-slate-800 rounded-full mb-8 overflow-hidden">
          <div
            className="h-full bg-indigo-500 transition-all duration-300"
            style={{ width: `${((mcqIndex) / 5) * 100}%` }}
          />
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">{currentQ.topic}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${
              currentQ.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400' :
              currentQ.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-400' :
              'bg-rose-500/10 text-rose-400'
            }`}>{currentQ.difficulty}</span>
          </div>
          <h3 className="text-xl font-semibold text-white mb-6">{currentQ.question}</h3>
          <div className="space-y-3">
            {currentQ.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleMCQSubmit(idx)}
                className="w-full text-left p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-indigo-500/50 hover:bg-indigo-600/10 transition-all group"
              >
                <span className="text-slate-500 mr-3 group-hover:text-indigo-400">
                  {String.fromCharCode(65 + idx)}.
                </span>
                <span className="text-slate-200 group-hover:text-white">{opt}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ========== VOICE ROUND ==========
  if (round === 'voice') {
    const currentQuestion = VOICE_QUESTIONS[voiceIndex];
    return (
      <div className="p-8 max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-bold text-white">Voice Round</h2>
            <p className="text-slate-400 text-sm">Question {voiceIndex + 1} of 3</p>
          </div>
        </div>

        <div className="h-1.5 bg-slate-800 rounded-full mb-8 overflow-hidden">
          <div
            className="h-full bg-cyan-500 transition-all duration-300"
            style={{ width: `${(voiceIndex / 3) * 100}%` }}
          />
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
          {/* Question */}
          <div className="flex items-start gap-4 mb-8">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-500/20">
              <Volume2 size={20} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-slate-500 mb-1">AI Interviewer</p>
              <p className="text-lg text-white">{currentQuestion}</p>
              <button
                onClick={() => speakQuestion(currentQuestion)}
                disabled={isSpeaking}
                className="mt-3 text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
              >
                {isSpeaking ? <Loader2 size={12} className="animate-spin" /> : <Volume2 size={12} />}
                {isSpeaking ? 'Speaking...' : 'Listen to question'}
              </button>
            </div>
          </div>

          {/* Answer area */}
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 mb-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-slate-400">Your Answer</span>
              <button
                onClick={isListening ? stopListening : startListening}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isListening
                    ? 'bg-rose-600/20 text-rose-400 border border-rose-500/30 animate-pulse'
                    : 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 hover:bg-indigo-600/30'
                }`}
              >
                {isListening ? <><MicOff size={16} /> Stop</> : <><Mic size={16} /> Start Recording</>}
              </button>
            </div>
            <p className="text-slate-300 min-h-[60px]">
              {transcript || <span className="text-slate-600 italic">Click &quot;Start Recording&quot; and speak your answer...</span>}
            </p>
          </div>

          <button
            onClick={submitVoiceAnswer}
            disabled={!transcript}
            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white py-3 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            Submit Answer <ChevronRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  // ========== RESULTS ==========
  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="text-center mb-10">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-500/20">
          <Sparkles size={32} className="text-white" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">Interview Complete!</h1>
        <p className="text-slate-400">Here&apos;s how you performed</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-6">
        <div className="text-center mb-8">
          <div className="text-6xl font-bold text-white mb-2">{totalScore}%</div>
          <p className="text-slate-400">Overall Score</p>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-8">
          <div className="bg-slate-800/50 rounded-xl p-4 text-center">
            <Brain size={24} className="text-indigo-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">{mcqScore}/5</div>
            <p className="text-xs text-slate-400 mt-1">MCQ Score</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-4 text-center">
            <Mic size={24} className="text-cyan-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">{voiceAnswers.length}/3</div>
            <p className="text-xs text-slate-400 mt-1">Voice Answers</p>
          </div>
        </div>

        {saving && (
          <p className="text-center text-sm text-slate-500 flex items-center justify-center gap-2">
            <Loader2 size={14} className="animate-spin" /> Saving results...
          </p>
        )}
      </div>

      {voiceFeedback && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-white mb-3">Voice feedback</h2>
          <pre className="text-sm text-slate-300 whitespace-pre-wrap bg-slate-800/40 border border-slate-700/40 rounded-xl p-4">
            {voiceFeedback}
          </pre>
        </div>
      )}

      <div className="flex gap-4">
        <button
          onClick={() => setRound('setup')}
          className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-xl font-medium transition-colors"
        >
          Try Again
        </button>
        <Link
          href="/analytics"
          className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-medium transition-colors text-center"
        >
          View Analytics
        </Link>
      </div>
    </div>
  );
}
