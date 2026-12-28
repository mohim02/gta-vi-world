"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { ShieldCheck, RefreshCw } from "lucide-react";

interface CommunityReport {
  id: string;
  reporter_id: string;
  discussion_id: string | null;
  comment_id: string | null;
  reason: string;
  details: string | null;
  status: "pending" | "reviewed" | "resolved" | "dismissed";
  created_at: string;
}

export default function ModeratorPanel() {
  const [isModerator, setIsModerator] = useState(false);
  const [reports, setReports] = useState<CommunityReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadReports() {
    setLoading(true);
    setError("");

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setError("Please sign in to access moderation.");
      setLoading(false);
      return;
    }

    const { data: moderator } = await supabase
      .from("community_moderators")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (!moderator) {
      setIsModerator(false);
      setLoading(false);
      return;
    }

    setIsModerator(true);

    const { data, error: reportsError } = await supabase
      .from("community_reports")
      .select("*")
      .order("created_at", { ascending: false });

    if (reportsError) {
      setError(reportsError.message);
    } else {
      setReports(data ?? []);
    }

    setLoading(false);
  }

  useEffect(() => {
    void loadReports();
  }, []);

  async function updateStatus(
    reportId: string,
    status: CommunityReport["status"]
  ) {
    const { error: updateError } = await supabase
      .from("community_reports")
      .update({ status })
      .eq("id", reportId);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setReports((current) =>
      current.map((report) =>
        report.id === reportId ? { ...report, status } : report
      )
    );
  }

  if (loading) {
    return <p className="text-slate-400">Loading moderation panel...</p>;
  }

  if (!isModerator) {
    return null;
  }

  return (
    <section className="rounded-2xl border border-purple-500/20 bg-[#101421]/80 p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-purple-400">
            <ShieldCheck size={22} />
            Moderator Panel
          </div>
          <h2 className="text-2xl font-bold text-white">
            Community Reports
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Review and manage reports submitted by community members.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadReports()}
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-300 hover:bg-white/5"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && (
        <p role="alert" className="mb-4 text-sm text-red-400">
          {error}
        </p>
      )}

      {reports.length === 0 ? (
        <p className="rounded-xl border border-white/10 p-5 text-slate-400">
          No community reports found.
        </p>
      ) : (
        <div className="space-y-4">
          {reports.map((report) => (
            <article
              key={report.id}
              className="rounded-xl border border-white/10 bg-[#171D2D] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-semibold text-white">
                  {report.reason.replaceAll("-", " ")}
                </h3>

                <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
                  {report.status}
                </span>
              </div>

              <p className="mt-3 text-sm text-slate-300">
                {report.details || "No additional details provided."}
              </p>

              <p className="mt-3 break-all text-xs text-slate-500">
                Report ID: {report.id}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Submitted: {new Date(report.created_at).toLocaleString()}
              </p>

              <label className="mt-4 block text-sm text-slate-300">
                Update report status
              </label>

              <select
                value={report.status}
                onChange={(event) =>
                  void updateStatus(
                    report.id,
                    event.target.value as CommunityReport["status"]
                  )
                }
                className="community-discussion-field mt-2 w-full rounded-lg border border-white/10 bg-[#080A12] p-3 text-sm text-white"
              >
                <option value="pending">Pending</option>
                <option value="reviewed">Reviewed</option>
                <option value="resolved">Resolved</option>
                <option value="dismissed">Dismissed</option>
              </select>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}