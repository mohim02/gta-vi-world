import { supabase } from "@/lib/supabase/client";

export interface CommunityReport {
  id: string;
  reporter_id: string;
  discussion_id: string | null;
  comment_id: string | null;
  reason: string;
  details: string | null;
  status: "pending" | "reviewed" | "resolved" | "dismissed";
  created_at: string;
}

export async function createReport(
  reason: string,
  details: string,
  discussionId?: string,
  commentId?: string
) {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      error: authError ?? new Error("Please sign in to report content."),
    };
  }

  if ((!discussionId && !commentId) || (discussionId && commentId)) {
    return { error: new Error("Select exactly one item to report.") };
  }

  const { error } = await supabase.from("community_reports").insert({
    reporter_id: user.id,
    discussion_id: discussionId ?? null,
    comment_id: commentId ?? null,
    reason,
    details: details.trim() || null,
  });

  return { error };
}