"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Plus, Trash2, Trophy } from "lucide-react";
import {
  createQuiz,
  getQuizzes,
  type CommunityQuiz,
} from "@/lib/community/quizzes";
import { supabase } from "@/lib/supabase/client";

export default function Quizzes() {
  const [quizzes, setQuizzes] = useState<CommunityQuiz[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", ""]);
  const [correctIndex, setCorrectIndex] = useState(0);
  const [explanation, setExplanation] = useState("");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<string[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  async function loadQuizzes() {
    setLoading(true);

    const { data, error } = await getQuizzes();

    if (error) {
      setError(error.message);
    } else {
      setQuizzes(data ?? []);
    }

    setLoading(false);
  }

  useEffect(() => {
    async function initialize() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUserId(user?.id ?? null);
      await loadQuizzes();
    }

    void initialize();
  }, []);

  function updateOption(index: number, value: string) {
    setOptions((current) =>
      current.map((option, i) => (i === index ? value : option))
    );
  }

  function addOption() {
    if (options.length < 6) {
      setOptions((current) => [...current, ""]);
    }
  }

  function removeOption(index: number) {
    if (options.length <= 2) return;

    setOptions((current) => current.filter((_, i) => i !== index));

    setCorrectIndex((current) => {
      if (current === index) return 0;
      if (current > index) return current - 1;
      return current;
    });
  }

  async function handleCreateQuiz() {
    setError("");
    setMessage("");

    if (!userId) {
      setError("Please sign in to create a quiz.");
      return;
    }

    const cleanOptions = options.map((option) => option.trim());

    if (question.trim().length < 5) {
      setError("Question must contain at least 5 characters.");
      return;
    }

    if (cleanOptions.some((option) => !option)) {
      setError("Please fill in every option.");
      return;
    }

    if (new Set(cleanOptions.map((option) => option.toLowerCase())).size !== cleanOptions.length) {
      setError("Please use different options.");
      return;
    }

    setSaving(true);

    const { data, error } = await createQuiz(
      question,
      cleanOptions,
      correctIndex,
      explanation
    );

    if (error) {
      setError(error.message);
      setSaving(false);
      return;
    }

    if (data) {
      setQuizzes((current) => [data, ...current]);
      setQuestion("");
      setOptions(["", "", ""]);
      setCorrectIndex(0);
      setExplanation("");
      setShowForm(false);
      setMessage("Quiz published successfully!");
    }

    setSaving(false);
  }

  function submitAnswer(quiz: CommunityQuiz) {
    if (answers[quiz.id] === undefined) return;

    setSubmitted((current) =>
      current.includes(quiz.id) ? current : [...current, quiz.id]
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-purple-400">
            <Trophy size={20} />
            <span className="text-sm font-semibold uppercase tracking-wider">
              Community Challenges
            </span>
          </div>

          <h2 className="text-2xl font-bold text-white">
            Community Quizzes
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Test your GTA VI knowledge and challenge the community.
          </p>
        </div>

        {userId && (
          <button
            type="button"
            onClick={() => setShowForm((current) => !current)}
            className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-purple-500"
          >
            <Plus size={17} />
            Create Quiz
          </button>
        )}
      </div>

      {message && (
        <p className="text-sm font-medium text-emerald-400">{message}</p>
      )}

      {error && (
        <p className="text-sm font-medium text-red-400">{error}</p>
      )}

      {showForm && (
        <div className="space-y-4 rounded-2xl border border-white/10 bg-[#171D2D] p-5">
          <h3 className="text-lg font-bold text-white">Create a Quiz</h3>

          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Enter your quiz question"
            maxLength={500}
            className="community-discussion-field w-full rounded-lg border border-white/10 bg-[#080A12] px-4 py-3 text-white"
          />

          <div className="space-y-3">
            {options.map((option, index) => (
              <div key={index} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="correct-option"
                  checked={correctIndex === index}
                  onChange={() => setCorrectIndex(index)}
                  aria-label={`Mark option ${index + 1} as correct`}
                />

                <input
                  value={option}
                  onChange={(event) =>
                    updateOption(index, event.target.value)
                  }
                  placeholder={`Option ${index + 1}`}
                  className="community-discussion-field min-w-0 flex-1 rounded-lg border border-white/10 bg-[#080A12] px-4 py-3 text-white"
                />

                {options.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeOption(index)}
                    className="rounded-lg p-2 text-red-400 hover:bg-white/10"
                    aria-label={`Remove option ${index + 1}`}
                  >
                    <Trash2 size={17} />
                  </button>
                )}
              </div>
            ))}
          </div>

          {options.length < 6 && (
            <button
              type="button"
              onClick={addOption}
              className="inline-flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300"
            >
              <Plus size={16} />
              Add Option
            </button>
          )}

          <p className="text-xs text-slate-400">
            Select the radio button beside the correct answer.
          </p>

          <textarea
            value={explanation}
            onChange={(event) => setExplanation(event.target.value)}
            placeholder="Explanation (optional)"
            rows={3}
            className="community-discussion-field w-full rounded-lg border border-white/10 bg-[#080A12] px-4 py-3 text-white"
          />

          <button
            type="button"
            onClick={() => void handleCreateQuiz()}
            disabled={saving}
            className="rounded-lg bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-500 disabled:opacity-50"
          >
            {saving ? "Publishing..." : "Publish Quiz"}
          </button>
        </div>
      )}

      {loading ? (
        <p className="text-sm text-slate-400">Loading quizzes...</p>
      ) : quizzes.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#171D2D] p-8 text-center">
          <Trophy size={32} className="mx-auto mb-3 text-purple-400" />
          <p className="font-semibold text-white">No quizzes yet</p>
          <p className="mt-2 text-sm text-slate-400">
            Be the first to create a community quiz!
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {quizzes.map((quiz) => {
            const hasSubmitted = submitted.includes(quiz.id);
            const selectedAnswer = answers[quiz.id];

            return (
              <div
                key={quiz.id}
                className="rounded-2xl border border-white/10 bg-[#171D2D] p-5"
              >
                <h3 className="mb-4 font-bold text-white">
                  {quiz.question}
                </h3>

                <div className="space-y-3">
                  {quiz.options.map((option, index) => {
                    const isCorrect =
                      hasSubmitted && index === quiz.correct_option_index;

                    const isWrong =
                      hasSubmitted &&
                      selectedAnswer === index &&
                      !isCorrect;

                    return (
                      <button
                        key={index}
                        type="button"
                        disabled={hasSubmitted}
                        onClick={() =>
                          setAnswers((current) => ({
                            ...current,
                            [quiz.id]: index,
                          }))
                        }
                        className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left text-sm transition ${
                          isCorrect
                            ? "border-emerald-500 bg-emerald-500/10 text-emerald-400"
                            : isWrong
                              ? "border-red-500 bg-red-500/10 text-red-400"
                              : selectedAnswer === index
                                ? "border-purple-500 bg-purple-500/10 text-purple-300"
                                : "border-white/10 text-slate-300 hover:bg-white/5"
                        }`}
                      >
                        <span className="flex-1">{option}</span>

                        {isCorrect && <CheckCircle2 size={18} />}
                      </button>
                    );
                  })}
                </div>

                {!hasSubmitted ? (
                  <button
                    type="button"
                    disabled={selectedAnswer === undefined}
                    onClick={() => submitAnswer(quiz)}
                    className="mt-4 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-500 disabled:opacity-40"
                  >
                    Submit Answer
                  </button>
                ) : (
                  <div className="community-quiz-feedback mt-4 rounded-lg border border-white/10 bg-[#080A12] p-4">
                    <p
                      className={`font-semibold ${
                        selectedAnswer === quiz.correct_option_index
                          ? "text-emerald-400"
                          : "text-red-400"
                      }`}
                    >
                      {selectedAnswer === quiz.correct_option_index
                        ? "Correct Answer!"
                        : "Incorrect Answer"}
                    </p>

                    {quiz.explanation && (
                      <p className="mt-2 text-sm text-slate-300">
                        {quiz.explanation}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}