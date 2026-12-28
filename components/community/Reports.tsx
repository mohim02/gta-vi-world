"use client";

import { useState } from "react";
import { Flag, X } from "lucide-react";
import { createReport } from "@/lib/community/reports";

interface ReportsProps {
  discussionId?: string;
  commentId?: string;
}

export default function Reports({
  discussionId,
  commentId,
}: ReportsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [reason, setReason] = useState("spam");
  const [details, setDetails] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (loading) return;

    setLoading(true);
    setMessage("");

    const { error } = await createReport(
      reason,
      details,
      discussionId,
      commentId
    );

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Report submitted successfully.");
      setDetails("");
      setIsOpen(false);
    }

    setLoading(false);
  }

  return (
    <div className="community-report">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-red-400"
      >
        <Flag size={15} />
        Report
      </button>

      {isOpen && (
        <div className="mt-3 rounded-xl border border-white/10 bg-[#171D2D] p-4">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-white">
              Report Content
            </h3>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close report form"
              className="text-slate-400 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>

          <label className="mb-2 block text-sm text-slate-300">
            Reason
          </label>

          <select
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            className="community-discussion-field mb-3 w-full rounded-lg border border-white/10 bg-[#080A12] p-3 text-sm text-white"
          >
            <option value="spam">Spam</option>
            <option value="harassment">Harassment</option>
            <option value="misinformation">Misinformation</option>
            <option value="inappropriate-content">
              Inappropriate Content
            </option>
            <option value="other">Other</option>
          </select>

          <textarea
            value={details}
            onChange={(event) => setDetails(event.target.value)}
            placeholder="Additional details (optional)"
            rows={3}
            maxLength={1000}
            className="community-discussion-field w-full rounded-lg border border-white/10 bg-[#080A12] p-3 text-sm text-white placeholder:text-slate-500"
          />

          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="mt-3 rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600 disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit Report"}
          </button>
        </div>
      )}

      {message && (
        <p role="status" className="mt-2 text-sm text-slate-400">
          {message}
        </p>
      )}
    </div>
  );
}