"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Loader2,
  Save,
  ShieldCheck,
} from "lucide-react";
import { supabase } from "@/lib/supabase/client";

interface Article {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string | null;
  content: string;
  status: string;
}

export default function EditArticlePage() {
  const router = useRouter();
  const params = useParams();
  const articleId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [article, setArticle] = useState<Article | null>(null);

  useEffect(() => {
    const loadArticle = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/admin/login");
        return;
      }

      const { data: admin, error: adminError } = await supabase
        .from("site_admins")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (adminError || !admin) {
        await supabase.auth.signOut();
        router.replace("/admin/login");
        return;
      }

      const { data, error } = await supabase
        .from("admin_articles")
        .select("*")
        .eq("id", articleId)
        .maybeSingle();

      if (error || !data) {
        setMessage("Article not found or could not be loaded.");
        setLoading(false);
        return;
      }

      setArticle(data as Article);
      setLoading(false);
    };

    if (articleId) {
      loadArticle();
    }
  }, [articleId, router]);

  const createSlug = (value: string) =>
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!article) return;

    setSaving(true);
    setMessage("");

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.replace("/admin/login");
      return;
    }

    const { data: admin, error: adminError } = await supabase
      .from("site_admins")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (adminError || !admin) {
      setMessage("Administrator permission could not be verified.");
      setSaving(false);
      return;
    }

    const { error } = await supabase
      .from("admin_articles")
      .update({
        title: article.title.trim(),
        slug: article.slug.trim(),
        category: article.category,
        excerpt: article.excerpt?.trim() ?? "",
        content: article.content.trim(),
        status: article.status,
        updated_at: new Date().toISOString(),
      })
      .eq("id", articleId);

    if (error) {
      setMessage(
        error.code === "23505"
          ? "This article slug already exists."
          : error.message
      );
    } else {
      setMessage("Article updated successfully!");
    }

    setSaving(false);
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#080A12] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-purple-500";

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080A12] text-purple-400">
        <Loader2 className="animate-spin" size={26} />
      </main>
    );
  }

  if (!article) {
    return (
      <main className="min-h-screen bg-[#080A12] p-8 text-white">
        <p>{message || "Article not found."}</p>
        <Link href="/admin" className="mt-5 inline-block text-purple-400">
          Back to Dashboard
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080A12] px-5 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold tracking-widest text-purple-400">
              <ShieldCheck size={18} />
              GTA VI WORLD ADMIN
            </div>
            <h1 className="text-3xl font-bold">Edit Article</h1>
            <p className="mt-2 text-sm text-gray-400">
              Update your existing article.
            </p>
          </div>

          <Link
            href="/admin"
            className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-gray-300 hover:bg-white/5"
          >
            <ArrowLeft size={16} />
            Dashboard
          </Link>
        </header>

        <form
          onSubmit={handleSave}
          className="space-y-6 rounded-2xl border border-white/10 bg-[#101421] p-5 sm:p-8"
        >
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Article Title
            </label>
            <input
              required
              value={article.title}
              onChange={(e) =>
                setArticle({ ...article, title: e.target.value })
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Article Slug
            </label>
            <input
              required
              value={article.slug}
              onChange={(e) =>
                setArticle({
                  ...article,
                  slug: createSlug(e.target.value),
                })
              }
              className={inputClass}
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Category
              </label>
              <select
                value={article.category}
                onChange={(e) =>
                  setArticle({ ...article, category: e.target.value })
                }
                className={inputClass}
              >
                <option value="guides">Guides</option>
                <option value="announcements">Announcements</option>
                <option value="updates">Updates</option>
                <option value="characters">Characters</option>
                <option value="vehicles">Vehicles</option>
                <option value="missions">Missions</option>
                <option value="locations">Locations</option>
                <option value="secrets">Secrets</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Publishing Status
              </label>
              <select
                value={article.status}
                onChange={(e) =>
                  setArticle({ ...article, status: e.target.value })
                }
                className={inputClass}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Short Description
            </label>
            <textarea
              rows={3}
              value={article.excerpt ?? ""}
              onChange={(e) =>
                setArticle({ ...article, excerpt: e.target.value })
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Article Content
            </label>
            <textarea
              required
              rows={14}
              value={article.content}
              onChange={(e) =>
                setArticle({ ...article, content: e.target.value })
              }
              className={inputClass}
            />
          </div>

          {message && (
            <p className="rounded-xl border border-purple-400/20 bg-purple-500/10 p-4 text-sm text-purple-200">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-3 font-semibold hover:bg-purple-500 disabled:opacity-50"
          >
            {saving ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <Save size={18} />
            )}
            {saving ? "Updating..." : "Save Changes"}
          </button>
        </form>
      </div>
    </main>
  );
}