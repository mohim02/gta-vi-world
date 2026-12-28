"use client";

import { useCallback, useEffect, useState } from "react";
import { MessageCircle, Send, Trash2 } from "lucide-react";
import Reports from "@/components/community/Reports";
import { supabase } from "@/lib/supabase/client";
import {
  createComment,
  createReply,
  deleteComment,
  deleteReply,
  getComments,
  getReplies,
  type CommunityComment,
  type CommunityReply,
} from "@/lib/community/comments";
interface CommentsProps {
  discussionId: string;
}

export default function Comments({ discussionId }: CommentsProps) {
  const [comments, setComments] = useState<CommunityComment[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
 const [replies, setReplies] = useState<Record<string, CommunityReply[]>>({});
const [replyContent, setReplyContent] = useState<Record<string, string>>({});
const [replyForms, setReplyForms] = useState<Record<string, boolean>>({});
  const loadComments = useCallback(async () => {
    setLoading(true);
    setError("");

    const [{ data, error: commentsError }, { data: authData }] =
      await Promise.all([
        getComments(discussionId),
        supabase.auth.getUser(),
      ]);

    setUserId(authData.user?.id ?? null);

    if (commentsError) {
      setError("Could not load comments. Please try again.");
    } else {
      setComments(data ?? []);
    }

    setLoading(false);
  }, [discussionId]);
  async function loadReplies(commentId: string) {
    const { data, error: repliesError } = await getReplies(commentId);

    if (!repliesError) {
      setReplies((current) => ({
        ...current,
        [commentId]: data ?? [],
      }));
    }
  }
    async function handleReplySubmit(
    event: React.FormEvent<HTMLFormElement>,
    commentId: string
  ) {
    event.preventDefault();

    const text = replyContent[commentId]?.trim();
    if (!text) return;

    const { error: replyError } = await createReply(commentId, text);

    if (replyError) {
      setError(replyError.message);
      return;
    }

    setReplyContent((current) => ({
      ...current,
      [commentId]: "",
    }));

    await loadReplies(commentId);
  }

  async function handleDeleteReply(replyId: string, commentId: string) {
    if (!window.confirm("Delete this reply?")) return;

    const { error: deleteError } = await deleteReply(replyId);

    if (deleteError) {
      setError("Could not delete this reply.");
      return;
    }

    await loadReplies(commentId);
  }
  useEffect(() => {
    void loadComments();
  }, [loadComments]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!content.trim()) return;
if (
  comments.some(
    (comment) =>
      comment.content.trim().toLowerCase() === content.trim().toLowerCase()
  )
) {
  setError("You have already posted this comment.");
  return;
}
    setSubmitting(true);

    const { error: createError } = await createComment({
      discussionId,
      content,
    });

    if (createError) {
      setError(createError.message);
    } else {
      setContent("");
      await loadComments();
    }

    setSubmitting(false);
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Are you sure you want to delete this comment?")) {
      return;
    }

    const { error: deleteError } = await deleteComment(id);

    if (deleteError) {
      setError("Could not delete this comment.");
    } else {
      setComments((current) =>
        current.filter((comment) => comment.id !== id)
      );
    }
  }

  return (
    <div className="mt-5 border-t border-white/10 pt-5">
      <h4 className="mb-4 flex items-center gap-2 font-semibold text-white">
        <MessageCircle size={17} />
        Comments ({comments.length})
      </h4>

      {userId ? (
        <form onSubmit={handleSubmit} className="mb-5 space-y-3">
          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="Write a comment..."
            maxLength={5000}
            required
            rows={3}
            className="community-discussion-field w-full resize-y rounded-xl border border-white/10 bg-[#080A12] px-4 py-3 text-white outline-none focus:border-purple-500"
          />

          <button
            type="submit"
            disabled={submitting || !content.trim()}
            className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-500 disabled:opacity-50"
          >
            <Send size={15} />
            {submitting ? "Posting..." : "Post Comment"}
          </button>
        </form>
      ) : (
        <p className="mb-5 text-sm text-slate-400">
          Sign in to write a comment.
        </p>
      )}

      {error && (
        <p role="alert" className="mb-4 text-sm text-red-400">
          {error}
        </p>
      )}

      {loading ? (
        <p className="py-4 text-sm text-slate-400">Loading comments...</p>
      ) : comments.length === 0 ? (
        <p className="py-4 text-sm text-slate-400">
          No comments yet. Start the conversation!
        </p>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="rounded-xl border border-white/10 bg-[#101421] p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">
                  {comment.content}
                </p>

                {userId === comment.user_id && (
                  <button
                    type="button"
                    onClick={() => void handleDelete(comment.id)}
                    aria-label="Delete your comment"
                    className="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-red-500/10 hover:text-red-400"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>

              <p className="mt-3 text-xs text-slate-500">
                {new Date(comment.created_at).toLocaleDateString()}
              </p>
                        <Reports commentId={comment.id} />
                          <button
                type="button"
                onClick={() => {
                  setReplyForms((current) => ({
                    ...current,
                    [comment.id]: !current[comment.id],
                  }));
                  void loadReplies(comment.id);
                }}
                className="mt-3 text-sm font-semibold text-purple-400 hover:text-purple-300"
              >
                Reply ({replies[comment.id]?.length ?? 0})
              </button>
                          {replyForms[comment.id] && (
                <div className="mt-3 space-y-3">
                  {replies[comment.id]?.map((reply) => (
                    <div
                      key={reply.id}
                      className="community-reply-card ml-4 rounded-lg border border-white/10 bg-[#080A12] p-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="whitespace-pre-wrap text-sm text-slate-300">
                          {reply.content}
                        </p>

                        {userId === reply.user_id && (
                          <button
                            type="button"
                            onClick={() =>
                              void handleDeleteReply(reply.id, comment.id)
                            }
                            aria-label="Delete your reply"
                            className="shrink-0 p-1 text-slate-400 hover:text-red-400"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>

                      <p className="mt-2 text-xs text-slate-500">
                        {new Date(reply.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  ))}

                  {userId && (
                    <form
                      onSubmit={(event) =>
                        void handleReplySubmit(event, comment.id)
                      }
                      className="ml-4 space-y-2"
                    >
                      <textarea
                        value={replyContent[comment.id] ?? ""}
                        onChange={(event) =>
                          setReplyContent((current) => ({
                            ...current,
                            [comment.id]: event.target.value,
                          }))
                        }
                        placeholder="Write a reply..."
                        maxLength={5000}
                        required
                        rows={2}
                        className="community-discussion-field w-full rounded-xl border border-white/10 bg-[#080A12] px-3 py-2 text-sm text-white outline-none focus:border-purple-500"
                      />

                      <button
                        type="submit"
                        className="rounded-lg bg-purple-600 px-3 py-2 text-xs font-semibold text-white hover:bg-purple-500"
                      >
                        Reply
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}