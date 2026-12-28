import { supabase } from "@/lib/supabase/client";

export interface CommunityQuiz {
  id: string;
  user_id: string;
  question: string;
  options: string[];
  correct_option_index: number;
  explanation: string | null;
  created_at: string;
}

export async function getQuizzes() {
  const { data, error } = await supabase
    .from("community_quizzes")
    .select("*")
    .order("created_at", { ascending: false });

  return {
    data: data as CommunityQuiz[] | null,
    error,
  };
}

export async function createQuiz(
  question: string,
  options: string[],
  correctOptionIndex: number,
  explanation: string
) {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      data: null,
      error: authError ?? new Error("Please log in to create a quiz."),
    };
  }

  const { data, error } = await supabase
    .from("community_quizzes")
    .insert({
      user_id: user.id,
      question: question.trim(),
      options,
      correct_option_index: correctOptionIndex,
      explanation: explanation.trim() || null,
    })
    .select()
    .single();

  return { data: data as CommunityQuiz | null, error };
}