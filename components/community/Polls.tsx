"use client";

import { useCallback, useEffect, useState } from "react";
import { BarChart3, Plus, CheckCircle2 } from "lucide-react";
import {
  createPoll,
  getPolls,
  getPollVotes,
  votePoll,
  type CommunityPoll,
  type CommunityPollVote,
} from "@/lib/community/polls";
import { supabase } from "@/lib/supabase/client";

export default function Polls() {
  const [polls, setPolls] = useState<CommunityPoll[]>([]);
  const [votes, setVotes] = useState<Record<string, CommunityPollVote[]>>({});
  const [userId, setUserId] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadPolls = useCallback(async () => {
    setLoading(true);

    const [{ data, error: pollError }, { data: authData }] =
      await Promise.all([
        getPolls(),
        supabase.auth.getUser(),
      ]);

    setUserId(authData.user?.id ?? null);

    if (pollError) {
      setError("Could not load polls.");
      setLoading(false);
      return;
    }

    const loadedPolls = data ?? [];
    setPolls(loadedPolls);

    const voteResults = await Promise.all(
      loadedPolls.map((poll) => getPollVotes(poll.id))
    );

    const voteMap: Record<string, CommunityPollVote[]> = {};

    loadedPolls.forEach((poll, index) => {
      voteMap[poll.id] = voteResults[index].data ?? [];
    });

    setVotes(voteMap);
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadPolls();
  }, [loadPolls]);

  async function handleCreatePoll(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError("");
    setMessage("");

    const cleanOptions = options
      .map((option) => option.trim())
      .filter(Boolean);

    if (question.trim().length < 5 || cleanOptions.length < 2) {
      setError("Enter a question and at least two options.");
      return;
    }

    if (cleanOptions.length > 6) {
      setError("You can add up to 6 options.");
      return;
    }

    setSubmitting(true);

    const { error: createError } = await createPoll(
      question,
      cleanOptions
    );

    if (createError) {
      setError(createError.message);
    } else {
      setQuestion("");
      setOptions(["", ""]);
      setShowForm(false);
      setMessage("Your poll was published successfully.");
      await loadPolls();
    }

    setSubmitting(false);
  }

  async function handleVote(pollId: string, optionIndex: number) {
    setError("");

    const { error: voteError } = await votePoll(pollId, optionIndex);

    if (voteError) {
      setError(
        voteError.message.includes("unique")
          ? "You have already voted in this poll."
          : voteError.message
      );
      await loadPolls();
      return;
    }

    await loadPolls();
  }

  return (
    <section className="mt-8 rounded-2xl border border-white/10 bg-[#101421]/80 p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-purple-400">
            Community Voting
          </p>
          <h2 className="mt-2 flex items-center gap-2 text-2xl font-bold text-white">
            <BarChart3 size={24} />
            Community Polls
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Share your opinion and vote on GTA VI topics.
          </p>
        </div>

        {userId && (
          <button
            type="button"
            onClick={() => setShowForm((current) => !current)}
            className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-purple-500"
          >
            <Plus size={17} />
            Create Poll
          </button>
        )}
      </div>

      {!userId && (
        <p className="mb-5 text-sm text-slate-400">
          Sign in to create polls and vote.
        </p>
      )}

      {showForm && (
        <form
          onSubmit={handleCreatePoll}
          className="mb-8 space-y-4 rounded-xl border border-purple-500/20 bg-purple-500/5 p-5"
        >
          <h3 className="font-semibold text-white">Create a Poll</h3>

          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ask a question..."
            maxLength={300}
            required
            className="community-discussion-field w-full rounded-xl border border-white/10 bg-[#080A12] px-4 py-3 text-white outline-none focus:border-purple-500"
          />

          {options.map((option, index) => (
            <div key={index} className="flex gap-2">
              <input
                value={option}
                onChange={(event) =>
                  setOptions((current) =>
                    current.map((item, itemIndex) =>
                      itemIndex === index ? event.target.value : item
                    )
                  )
                }
                placeholder={`Option ${index + 1}`}
                maxLength={150}
                required
                className="community-discussion-field w-full rounded-xl border border-white/10 bg-[#080A12] px-4 py-3 text-white outline-none focus:border-purple-500"
              />

              {options.length > 2 && (
                <button
                  type="button"
                  onClick={() =>
                    setOptions((current) =>
                      current.filter((_, itemIndex) => itemIndex !== index)
                    )
                  }
                  className="rounded-lg px-3 text-red-400 hover:bg-red-500/10"
                >
                  Remove
                </button>
              )}
            </div>
          ))}

          {options.length < 6 && (
            <button
              type="button"
              onClick={() => setOptions((current) => [...current, ""])}
              className="text-sm font-semibold text-purple-400 hover:text-purple-300"
            >
              + Add Option
            </button>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="block rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-500 disabled:opacity-50"
          >
            {submitting ? "Publishing..." : "Publish Poll"}
          </button>
        </form>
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
          Loading polls...
        </p>
      ) : polls.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/10 py-10 text-center">
          <BarChart3 size={32} className="mx-auto mb-3 text-purple-400" />
          <h3 className="font-semibold text-white">No Polls Yet</h3>
          <p className="mt-2 text-sm text-slate-400">
            Be the first to create a community poll!
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {polls.map((poll) => {
            const pollVotes = votes[poll.id] ?? [];
            const totalVotes = pollVotes.length;
            const userVote = pollVotes.find(
              (vote) => vote.user_id === userId
            );

            return (
              <article
                key={poll.id}
                className="rounded-xl border border-white/10 bg-[#171D2D] p-5"
              >
                <h3 className="text-lg font-bold text-white">
                  {poll.question}
                </h3>

                <p className="mt-2 text-xs text-slate-500">
                  {totalVotes} {totalVotes === 1 ? "vote" : "votes"}
                </p>

                <div className="mt-4 space-y-3">
                  {poll.options.map((option, index) => {
                    const optionVotes = pollVotes.filter(
                      (vote) => vote.option_index === index
                    ).length;

                    const percentage =
                      totalVotes > 0
                        ? Math.round((optionVotes / totalVotes) * 100)
                        : 0;

                    return (
                      <div key={index}>
                        <button
                          type="button"
                          disabled={!userId || !!userVote}
                          onClick={() => void handleVote(poll.id, index)}
                          className={`w-full rounded-lg border p-3 text-left transition ${
                            userVote?.option_index === index
                              ? "border-purple-500 bg-purple-500/10"
                              : "border-white/10 hover:border-purple-500/50"
                          } disabled:cursor-default`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-sm text-slate-200">
                              {option}
                            </span>

                            {userVote && (
                              <span className="text-xs font-semibold text-purple-300">
                                {percentage}%
                              </span>
                            )}
                          </div>

                          {userVote && (
                            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                              <div
                                className="h-full rounded-full bg-purple-500 transition-all"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>

                {userVote && (
                  <p className="mt-4 flex items-center gap-2 text-xs text-emerald-400">
                    <CheckCircle2 size={15} />
                    You have voted in this poll.
                  </p>
                )}

                {!userId && (
                  <p className="mt-3 text-xs text-slate-500">
                    Sign in to vote.
                  </p>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}