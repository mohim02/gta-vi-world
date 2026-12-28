
import { supabase } from "@/lib/supabase/client";

export type DiscussionCategory =
  | "general"
  | "game-updates"
  | "tips-strategies"
  | "challenges";

export interface CommunityDiscussion {
  id: string;
  user_id: string;
  title: string;
  content: string;
  category: DiscussionCategory;
  created_at: string;
  updated_at: string;
}

export interface CreateDiscussionInput {
  title: string;
  content: string;
  category: DiscussionCategory;
}

export async function getDiscussions() {
  const { data, error } = await supabase
    .from("community_discussions")
    .select("*")
    .order("created_at", { ascending: false });

  return {
    data: data as CommunityDiscussion[] | null,
    error,
  };
}

export async function createDiscussion(
  input: CreateDiscussionInput
) {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      data: null,
      error: authError ?? new Error("Please log in to create a discussion."),
    };
  }

  const { data, error } = await supabase
    .from("community_discussions")
    .insert({
      user_id: user.id,
      title: input.title.trim(),
      content: input.content.trim(),
      category: input.category,
    })
    .select()
    .single();

  return {
    data: data as CommunityDiscussion | null,
    error,
  };
}

export async function updateDiscussion(
  id: string,
  input: CreateDiscussionInput
) {
  const { data, error } = await supabase
    .from("community_discussions")
    .update({
      title: input.title.trim(),
      content: input.content.trim(),
      category: input.category,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  return {
    data: data as CommunityDiscussion | null,
    error,
  };
}

export async function deleteDiscussion(id: string) {
  const { error } = await supabase
    .from("community_discussions")
    .delete()
    .eq("id", id);

  return { error };
}
export async function getDiscussionReactions(discussionId: string) {
  const { data, error } = await supabase
    .from("community_reactions")
    .select("*")
    .eq("discussion_id", discussionId);

  return { data, error };
}

export async function toggleDiscussionReaction(discussionId: string) {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      error: authError ?? new Error("Please log in to react."),
    };
  }

  const { data: existing, error: fetchError } = await supabase
    .from("community_reactions")
    .select("id")
    .eq("discussion_id", discussionId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (fetchError) return { error: fetchError };

  if (existing) {
    const { error } = await supabase
      .from("community_reactions")
      .delete()
      .eq("id", existing.id);

    return { error };
  }

  const { error } = await supabase
    .from("community_reactions")
    .insert({
      discussion_id: discussionId,
      user_id: user.id,
      reaction_type: "like",
    });

  return { error };
}