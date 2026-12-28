
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { MessageCircle, Send, Trash2, RefreshCw } from "lucide-react";
import Comments from "@/components/community/Comments";
import Reports from "@/components/community/Reports";
import { supabase } from "@/lib/supabase/client";
import {
    createDiscussion,
  deleteDiscussion,
  getDiscussions,
  getDiscussionReactions,
  toggleDiscussionReaction,
  type CommunityDiscussion,
  type DiscussionCategory,
} from "@/lib/community/discussions";

const categories: {
  value: DiscussionCategory;
  label: string;
}[] = [
  { value: "general", label: "General Discussions" },
  { value: "game-updates", label: "Game Updates" },
  { value: "tips-strategies", label: "Tips & Strategies" },
  { value: "challenges", label: "Challenges & Polls" },
];

export default function Discussions() {
  const [discussions, setDiscussions] = useState<CommunityDiscussion[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] =
    useState<DiscussionCategory>("general");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
const [reactionCounts, setReactionCounts] = useState<Record<string, number>>({});
const [userReactions, setUserReactions] = useState<string[]>([]);
  const loadDiscussions = useCallback(async () => {
    setLoading(true);
    setError("");

    const [{ data, error: discussionError }, { data: authData }] =
      await Promise.all([
        getDiscussions(),
        supabase.auth.getUser(),
      ]);

    setUserId(authData.user?.id ?? null);

    if (discussionError) {
      setError("Could not load discussions. Please try again.");
    } else {
      setDiscussions(data ?? []);
    (data ?? []).forEach((discussion) => {
  void loadReactions(discussion.id);
});
    }


    setLoading(false);
  }, []);

  useEffect(() => {
    void loadDiscussions();
  }, [loadDiscussions]);
  async function loadReactions(discussionId: string) {
    const { data, error } = await getDiscussionReactions(discussionId);

    if (error) return;

    setReactionCounts((current) => ({
      ...current,
      [discussionId]: data?.length ?? 0,
    }));

    setUserReactions((current) =>
      data?.some((reaction) => reaction.user_id === userId)
        ? current.includes(discussionId)
          ? current
          : [...current, discussionId]
        : current.filter((id) => id !== discussionId)
    );
  }
   async function handleReaction(discussionId: string) {
    if (!userId) {
      setError("Please sign in to react.");
      return;
    }

    const { error } = await toggleDiscussionReaction(discussionId);

    if (error) {
      setError(error.message);
      return;
    }

    await loadReactions(discussionId);
  }
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (title.trim().length < 5 || content.trim().length < 10) {
      setError("Title needs 5 characters and content needs 10 characters.");
      return;
    }
if (
  discussions.some(
    (discussion) =>
      discussion.title.trim().toLowerCase() === title.trim().toLowerCase() &&
      discussion.content.trim().toLowerCase() === content.trim().toLowerCase()
  )
) {
  setError("You have already posted this discussion.");
  return;
}
    setSubmitting(true);

    const { error: createError } = await createDiscussion({
      title,
      content,
      category,
    });

    if (createError) {
      setError(createError.message);
    } else {
      setTitle("");
      setContent("");
      setCategory("general");
      setMessage("Your discussion was published successfully.");
      await loadDiscussions();
    }

    setSubmitting(false);
  }

  async function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this discussion?"
    );

    if (!confirmed) return;

    const { error: deleteError } = await deleteDiscussion(id);

    if (deleteError) {
      setError("Could not delete this discussion.");
      return;
    }

    setDiscussions((current) =>
      current.filter((discussion) => discussion.id !== id)
    );
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-[#101421]/80 p-6 sm:p-8">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-purple-400">
            Community Hub
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white">
            Community Discussions
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Share ideas and discuss GTA VI with the community.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadDiscussions()}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10 disabled:opacity-50"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {userId ? (
        <form
          onSubmit={handleSubmit}
          className="mb-8 space-y-4 rounded-xl border border-purple-500/20 bg-purple-500/5 p-5"
        >
          <h3 className="font-semibold text-white">
            Start a Discussion
          </h3>

          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={150}
            minLength={5}
            required
            placeholder="Discussion title"
            className="community-discussion-field w-full rounded-xl border border-white/10 bg-[#080A12] px-4 py-3 text-white outline-none transition focus:border-purple-500"
          />

          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value as DiscussionCategory)}
        className="community-discussion-field w-full rounded-xl border border-white/10 bg-[#080A12] px-4 py-3 text-white outline-none focus:border-purple-500"
          >
            {categories.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            maxLength={10000}
            minLength={10}
            required
            rows={5}
            placeholder="What would you like to discuss?"
            className="community-discussion-field w-full resize-y rounded-xl border border-white/10 bg-[#080A12] px-4 py-3 text-white outline-none transition focus:border-purple-500"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500">
              {content.length}/10000 characters
            </span>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={16} />
              {submitting ? "Publishing..." : "Publish Discussion"}
            </button>
          </div>
        </form>
      ) : (
        <div className="mb-8 rounded-xl border border-purple-500/20 bg-purple-500/5 p-5">
          <p className="text-sm leading-7 text-slate-300">
            Sign in to start your own discussion with the community.
          </p>
          <Link
            href="/en/login"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-500"
          >
            Sign In to Participate
          </Link>
        </div>
      )}

      {message && (
        <p role="status" className="mb-5 text-sm text-emerald-400">
          {message}
        </p>
      )}

      {error && (
        <p role="alert" className="mb-5 text-sm text-red-400">
          {error}
        </p>
      )}

      {loading ? (
        <p className="py-8 text-center text-sm text-slate-400">
          Loading discussions...
        </p>
      ) : discussions.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/10 py-12 text-center">
          <MessageCircle
            size={34}
            className="mx-auto mb-4 text-purple-400"
          />
          <h3 className="font-semibold text-white">
            No Discussions Yet
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            Be the first to start a conversation!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {discussions.map((discussion) => {
            const categoryLabel =
              categories.find(
                (item) => item.value === discussion.category
              )?.label ?? "General Discussions";

            return (
              <article
                key={discussion.id}
                className="rounded-xl border border-white/10 bg-[#171D2D] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-purple-400">
                      {categoryLabel}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-white">
                      {discussion.title}
                    </h3>
                  </div>

                  {userId === discussion.user_id && (
                    <button
                      type="button"
                      onClick={() => void handleDelete(discussion.id)}
                      aria-label="Delete your discussion"
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-red-500/10 hover:text-red-400"
                    >
                      <Trash2 size={17} />
                    </button>
                  )}
                </div>

                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-300">
                  {discussion.content}
                </p>

                <p className="mt-4 text-xs text-slate-500">
                  Community member ·{" "}
                  {new Date(discussion.created_at).toLocaleDateString()}
                </p>
                              <button
                  type="button"
                  onClick={() => void handleReaction(discussion.id)}
                  className={`mt-4 inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition ${
                    userReactions.includes(discussion.id)
                      ? "border-purple-500 bg-purple-500/20 text-purple-300"
                      : "border-white/10 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  👍 Like ({reactionCounts[discussion.id] ?? 0})
                </button>
              <Reports discussionId={discussion.id} />
              <Comments discussionId={discussion.id} />
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
