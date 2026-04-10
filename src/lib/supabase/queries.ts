import { supabase } from './client';

export type Problem = {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  tags: string[];
};

export type Submission = {
  id: string;
  problem_id: string;
  code: string;
  language: string;
  result: 'Pending' | 'Passed' | 'Failed' | 'Error';
  execution_time?: number;
};

// --- Problems ---
export async function getProblems() {
  const { data, error } = await supabase
    .from('problems')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function getProblemById(id: string) {
  const { data, error } = await supabase
    .from('problems')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

// --- Submissions ---
export async function createSubmission(submissionData: Omit<Submission, 'id'> & { user_id: string }) {
  const { data, error } = await supabase
    .from('submissions')
    .insert([submissionData])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getUserSubmissions(userId: string) {
  const { data, error } = await supabase
    .from('submissions')
    .select('*, problems(title)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

// --- Interviews ---
export async function saveInterviewResult(interviewData: {
  user_id: string;
  score: number;
  feedback: string;
  duration: number;
}) {
  const { data, error } = await supabase
    .from('interviews')
    .insert([interviewData])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getUserInterviews(userId: string) {
  const { data, error } = await supabase
    .from('interviews')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

// --- Analytics ---
export async function getUserAnalytics(userId: string) {
  const { data, error } = await supabase
    .from('analytics')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error && error.code !== 'PGRST116') throw error; // PGRST116 means no rows found
  return data;
}

export async function updateUserAnalytics(userId: string, analyticsData: { accuracy: number; avg_time: number; weak_topics: string[] }) {
  const { data, error } = await supabase
    .from('analytics')
    .upsert({ user_id: userId, ...analyticsData }, { onConflict: 'user_id' })
    .select()
    .single();

  if (error) throw error;
  return data;
}
