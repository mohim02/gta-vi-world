import { supabase } from "@/lib/supabase/client";

export interface CommunityPoll {
  id: string;
  user_id: string;
  discussion_id: string | null;
  question: string;
  options: string[];
  created_at: string;
}

export interface CommunityPollVote {
  id: string;
  poll_id: string;
  user_id: string;
  option_index: number;
  created_at: string;
}

export async function getPolls() {
  const { data, error } = await supabase
    .from("community_polls")
    .select("*")
    .order("created_at", { ascending: false });

  return {
    data: data as CommunityPoll[] | null,
    error,
  };
}

export async function createPoll(
  question: string,
  options: string[]
) {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      data: null,
      error: authError ?? new Error("Please log in to create a poll."),
    };
  }

  const { data, error } = await supabase
    .from("community_polls")
    .insert({
      user_id: user.id,
      question: question.trim(),
      options,
    })
    .select()
    .single();

  return { data: data as CommunityPoll | null, error };
}

export async function getPollVotes(pollId: string) {
  const { data, error } = await supabase
    .from("community_poll_votes")
    .select("*")
    .eq("poll_id", pollId);

  return {
    data: data as CommunityPollVote[] | null,
    error,
  };
}

export async function votePoll(
  pollId: string,
  optionIndex: number
) {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      error: authError ?? new Error("Please log in to vote."),
    };
  }

  const { error } = await supabase
    .from("community_poll_votes")
    .insert({
      poll_id: pollId,
      user_id: user.id,
      option_index: optionIndex,
    });

  return { error };
}