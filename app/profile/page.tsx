"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

export default function ProfilePage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      const { data, error: userError } = await supabase.auth.getUser();

      if (userError || !data.user) {
        router.replace("/en/login");
        return;
      }

      setName(data.user.user_metadata?.full_name || "");
      setEmail(data.user.email || "");
      setLoading(false);
    };

    loadProfile();
  }, [router]);

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setSaving(true);

    try {
      const { error: updateError } = await supabase.auth.updateUser({
        data: { full_name: name.trim() },
      });

      if (updateError) {
        setError(updateError.message);
      } else {
        setMessage("Profile updated successfully.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    const { error: logoutError } = await supabase.auth.signOut();

    if (logoutError) {
      setError(logoutError.message);
      return;
    }

    router.replace("/en/login");
    router.refresh();
  };

  if (loading) {
    return (
      <main className="min-h-screen ambient-background flex items-center justify-center">
        <p className="text-slate-400">Loading profile...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen ambient-background flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#101421]/90 p-7 shadow-2xl backdrop-blur-xl sm:p-9">
        <div className="mb-8 text-center">
          <Link href="/" className="text-2xl font-bold tracking-wide">
            <span className="text-purple-400">GTA VI</span>{" "}
            <span className="text-white">WORLD</span>
          </Link>

          <h1 className="mt-7 text-3xl font-bold text-white">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Manage your account information.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm text-slate-300"
            >
              Full Name
            </label>

            <input
              id="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              maxLength={80}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-purple-500"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm text-slate-300"
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              value={email}
              readOnly
              className="w-full cursor-not-allowed rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-slate-400 outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-400">
              {error}
            </p>
          )}

          {message && (
            <p role="status" className="text-sm text-green-400">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-xl bg-purple-600 px-4 py-3 font-semibold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-4 w-full rounded-xl border border-red-500/40 px-4 py-3 font-semibold text-red-400 transition hover:bg-red-500/10"
        >
          Sign Out
        </button>
      </div>
    </main>
  );
}