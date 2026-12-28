import { supabase } from "@/lib/supabase/client";

export interface CommunityComment {
  id: string;
  discussion_id: string;
  user_id: string;
  content: string;
  created_at: string;
  updated_at: string;
}
export interface CommunityReply {
  id: string;
  comment_id: string;
  user_id: string;
  content: string;
  created_at: string;
  updated_at: string;
}
export interface CreateCommentInput {
  discussionId: string;
  content: string;
}

export async function getComments(discussionId: string) {
  const { data, error } = await supabase
    .from("community_comments")
    .select("*")
    .eq("discussion_id", discussionId)
    .order("created_at", { ascending: true });

  return {
    data: data as CommunityComment[] | null,
    error,
  };
}

export async function createComment(input: CreateCommentInput) {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      data: null,
      error: authError ?? new Error("Please log in to comment."),
    };
  }

  const { data, error } = await supabase
    .from("community_comments")
    .insert({
      discussion_id: input.discussionId,
      user_id: user.id,
      content: input.content.trim(),
    })
    .select()
    .single();

  return {
    data: data as CommunityComment | null,
    error,
  };
}

export async function updateComment(id: string, content: string) {
  const { data, error } = await supabase
    .from("community_comments")
    .update({
      content: content.trim(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  return {
    data: data as CommunityComment | null,
    error,
  };
}

export async function deleteComment(id: string) {
  const { error } = await supabase
    .from("community_comments")
    .delete()
    .eq("id", id);

  return { error };
}
export async function getReplies(commentId: string) {
  const { data, error } = await supabase
    .from("community_replies")
    .select("*")
    .eq("comment_id", commentId)
    .order("created_at", { ascending: true });

  return {
    data: data as CommunityReply[] | null,
    error,
  };
}

export async function createReply(
  commentId: string,
  content: string
) {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      data: null,
      error: authError ?? new Error("Please log in to reply."),
    };
  }

  const { data, error } = await supabase
    .from("community_replies")
    .insert({
      comment_id: commentId,
      user_id: user.id,
      content: content.trim(),
    })
    .select()
    .single();

  return {
    data: data as CommunityReply | null,
    error,
  };
}

export async function deleteReply(id: string) {
  const { error } = await supabase
    .from("community_replies")
    .delete()
    .eq("id", id);

  return { error };
}