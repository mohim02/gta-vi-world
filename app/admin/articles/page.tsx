"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, FileText, Loader2, Save, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";

export default function CreateArticlePage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
   const [articles, setArticles] = useState<
    { id: string; title: string; slug: string; category: string; status: string }[]
  >([]);
    const [articleFilter, setArticleFilter] = useState("all");
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("guides");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("draft");
const [scheduledAt, setScheduledAt] = useState("");
  useEffect(() => {
    const verifyAdmin = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/admin/login");
        return;
      }

      const { data, error } = await supabase
        .from("site_admins")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (error || !data) {
        await supabase.auth.signOut();
        router.replace("/admin/login");
        return;
      }

            const { data: articleData, error: articlesError } = await supabase
        .from("admin_articles")
        .select("id, title, slug, category, status")
        .order("created_at", { ascending: false });

      if (!articlesError) {
        setArticles(articleData ?? []);
      }

      setAdminEmail(user.email ?? "");
      setLoading(false);
    };

    verifyAdmin();
  }, [router]);

  const createSlug = (value: string) =>
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const handleTitleChange = (value: string) => {
    setTitle(value);
    setSlug(createSlug(value));
  };
  const handleDelete = async (articleId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this article?"
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("admin_articles")
      .delete()
      .eq("id", articleId);

    if (error) {
      setMessage(error.message);
      return;
    }

    setArticles((current) =>
      current.filter((article) => article.id !== articleId)
    );

    setMessage("Article deleted successfully!");
  };
  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    if (!title.trim() || !slug.trim() || !content.trim()) {
      setMessage("Please complete the title, slug and article content.");
      return;
    }

    setSaving(true);

    try {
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
        await supabase.auth.signOut();
        router.replace("/admin/login");
        return;
      }

      const { error } = await supabase.from("admin_articles").insert({
        title: title.trim(),
        slug: slug.trim(),
        category,
        excerpt: excerpt.trim(),
        content: content.trim(),
        status,
       scheduled_at: status === "scheduled" ? new Date(scheduledAt).toISOString() : null,
        created_by: user.id,
      });

      if (error) {
        if (error.code === "42P01" || error.code === "PGRST205") {
          setMessage(
            "The admin_articles database table has not been created yet."
          );
        } else if (error.code === "23505") {
          setMessage("This article slug already exists. Please change it.");
        } else {
          setMessage(error.message);
        }
        return;
      }

      setMessage("Article created successfully!");

      setTitle("");
      setSlug("");
      setCategory("guides");
      setExcerpt("");
      setContent("");
      setStatus("draft");
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080A12] text-white">
        <Loader2 className="animate-spin text-purple-400" size={25} />
      </main>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#080A12] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-purple-500";

  return (
    <main className="min-h-screen bg-[#080A12] px-5 py-8 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold tracking-widest text-purple-400">
              <ShieldCheck size={18} />
              GTA VI WORLD ADMIN
            </div>

            <h1 className="text-3xl font-bold">Create Article</h1>

            <p className="mt-2 text-sm text-gray-400">
              Add a new article to your website content library.
            </p>
          </div>

          <Link
            href="/admin"
            className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:bg-white/5"
          >
            <ArrowLeft size={16} />
            Dashboard
          </Link>
        </header>

        <div className="mb-7 rounded-2xl border border-purple-500/20 bg-purple-500/5 p-5">
          <div className="flex items-center gap-3">
            <FileText className="text-purple-400" size={24} />
            <div>
              <p className="font-semibold">Article Editor</p>
              <p className="text-xs text-gray-400">{adminEmail}</p>
            </div>
          </div>
        </div>
        <section className="mb-8 rounded-2xl border border-white/10 bg-[#101421] p-5 sm:p-8">
          <h2 className="mb-5 text-xl font-bold">Article Management</h2>
          <select
            value={articleFilter}
            onChange={(event) => setArticleFilter(event.target.value)}
            className="mb-5 rounded-xl border border-white/10 bg-[#080A12] px-4 py-2.5 text-sm text-white outline-none focus:border-purple-500"
          >
            <option value="all">All Articles</option>
            <option value="draft">Drafts Only</option>
            <option value="published">Published Only</option>
          </select>
                   <div className="mb-5 flex flex-wrap gap-3">
            <span className="rounded-lg border border-yellow-400/20 bg-yellow-500/10 px-3 py-2 text-sm text-yellow-300">
              Drafts: {articles.filter((article) => article.status === "draft").length}
            </span>
            <span className="rounded-lg border border-green-400/20 bg-green-500/10 px-3 py-2 text-sm text-green-300">
              Published: {articles.filter((article) => article.status === "published").length}
            </span>
          </div>
                      {articles.length === 0 ? (
            <p className="text-sm text-gray-400">No articles created yet.</p>
          ) : (
            <div className="space-y-3">
                            {articles
                .filter(
                  (article) =>
                    articleFilter === "all" || article.status === articleFilter
                )
                .map((article) => (
                <div
                  key={article.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 p-4"
                >
                  <div>
                    <p className="font-semibold">{article.title}</p>
                    <p className="mt-1 text-xs text-gray-400">
                      {article.category} · {article.status}
                    </p>
                  </div>

                                    <div className="flex gap-2">
                    <Link
                      href={`/admin/articles/${article.id}`}
                      className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-500"
                    >
                      Edit
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleDelete(article.id)}
                      className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-500"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
        <form
          onSubmit={handleSave}
          className="space-y-6 rounded-2xl border border-white/10 bg-[#101421] p-5 sm:p-8"
        >
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Article Title *
            </label>
            <input
              value={title}
              onChange={(event) => handleTitleChange(event.target.value)}
              placeholder="Enter article title"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Article Slug *
            </label>
            <input
              value={slug}
              onChange={(event) => setSlug(createSlug(event.target.value))}
              placeholder="article-url-slug"
              className={inputClass}
              required
            />
            <p className="mt-2 text-xs text-gray-500">
              Used in the article URL. Automatically generated from the title.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Category
              </label>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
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
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Publishing Status
              </label>
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className={inputClass}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="scheduled">Scheduled</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Short Description
                      {status === "scheduled" && (
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Scheduled Date & Time
              </label>
              <input
                type="datetime-local"
                value={scheduledAt}
                onChange={(event) => setScheduledAt(event.target.value)}
                min={new Date().toISOString().slice(0, 16)}
                className={inputClass}
                required
              />
            </div>
          )}
            </label>
            <textarea
              value={excerpt}
              onChange={(event) => setExcerpt(event.target.value)}
              placeholder="Write a short article description..."
              rows={3}
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Article Content *
            </label>
            <textarea
              value={content}
              onChange={(event) => setContent(event.target.value)}
              placeholder="Write your article content here..."
              rows={14}
              className={inputClass}
              required
            />
          </div>

          {message && (
            <div className="rounded-xl border border-purple-400/20 bg-purple-500/10 px-4 py-3 text-sm text-purple-200">
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3.5 font-semibold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            {saving ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <Save size={18} />
            )}
            {saving ? "Saving Article..." : "Create Article"}
          </button>
        </form>
      </div>
    </main>
  );
}