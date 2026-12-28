"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  FileText,
  Newspaper,
  Users,
  Car,
  MapPin,
  Target,
  Image,
  BarChart3,
  Settings,
  Flag,
  Activity,
  Tags,
  Languages,
  Megaphone,
  Loader2,
} from "lucide-react";
import { supabase } from "@/lib/supabase/client";

const adminSections = [
  {
    title: "Articles",
    description: "Create, edit and manage website articles.",
    icon: FileText,
    status: "Upcoming",
  },
  {
    title: "News",
    description: "Manage GTA VI news and announcements.",
    icon: Newspaper,
    status: "Upcoming",
  },
  {
    title: "Characters",
    description: "Manage character information.",
    icon: Users,
    status: "Upcoming",
  },
  {
    title: "Vehicles",
    description: "Manage vehicles and their information.",
    icon: Car,
    status: "Upcoming",
  },
  {
    title: "Missions",
    description: "Manage missions and walkthroughs.",
    icon: Target,
    status: "Upcoming",
  },
  {
    title: "Locations",
    description: "Manage map locations and points of interest.",
    icon: MapPin,
    status: "Upcoming",
  },
  {
    title: "Media Library",
    description: "Manage images and other media.",
    icon: Image,
    status: "Upcoming",
  },
  {
    title: "Users",
    description: "Manage registered website users.",
    icon: Users,
    status: "Upcoming",
  },
  {
    title: "Comment Moderation",
    description: "Review and moderate community comments.",
    icon: Flag,
    status: "Upcoming",
  },
  {
    title: "Categories & Tags",
    description: "Organize website content.",
    icon: Tags,
    status: "Upcoming",
  },
  {
    title: "Translations",
    description: "Manage multilingual website content.",
    icon: Languages,
    status: "Upcoming",
  },
  {
    title: "Advertisements",
    description: "Manage website advertising settings.",
    icon: Megaphone,
    status: "Upcoming",
  },
  {
    title: "Analytics",
    description: "View website performance and statistics.",
    icon: BarChart3,
    status: "Upcoming",
  },
  {
    title: "Website Settings",
    description: "Manage global website settings.",
    icon: Settings,
    status: "Upcoming",
  },
  {
    title: "Activity Logs",
    description: "Review administrative activities.",
    icon: Activity,
    status: "Upcoming",
  },
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [adminEmail, setAdminEmail] = useState("");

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

      setAdminEmail(user.email ?? "");
      setLoading(false);
    };

    verifyAdmin();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080A12] text-white">
        <div className="flex items-center gap-3 text-purple-300">
          <Loader2 className="animate-spin" size={22} />
          Verifying administrator access...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080A12] px-5 py-8 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 flex flex-wrap items-center justify-between gap-5 border-b border-white/10 pb-7">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold tracking-widest text-purple-400">
              <ShieldCheck size={18} />
              GTA VI WORLD
            </div>

            <h1 className="text-3xl font-bold sm:text-4xl">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              Manage your website from one central control panel.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-xs text-gray-500">Administrator</p>
              <p className="text-sm text-gray-300">{adminEmail}</p>
            </div>

            <button
              onClick={handleLogout}
              className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-300 transition hover:bg-red-500/20"
            >
              Logout
            </button>
          </div>
        </header>

        <section className="mb-10">
          <div className="rounded-2xl border border-purple-500/20 bg-gradient-to-r from-purple-500/10 to-blue-500/10 p-6 sm:p-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-purple-300">
              Control Center
            </p>

            <h2 className="text-2xl font-bold sm:text-3xl">
              Welcome to GTA VI WORLD Admin
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-400">
              Your administration workspace is ready. Content management,
              publishing tools and website controls will be added here.
            </p>
          </div>
        </section>

        <section>
          <div className="mb-6">
            <h2 className="text-xl font-bold">Management Sections</h2>
            <p className="mt-1 text-sm text-gray-500">
              Administration tools planned for this dashboard.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {adminSections.map((section) => {
              const Icon = section.icon;

              return (
                <div
                  key={section.title}
                  className="rounded-2xl border border-white/10 bg-[#101421] p-6 transition hover:border-purple-500/40"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="rounded-xl bg-purple-500/10 p-3 text-purple-300">
                      <Icon size={23} />
                    </div>

                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-400">
                      {section.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold">
                    {section.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    {section.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <footer className="mt-14 border-t border-white/10 pt-6 text-center text-xs text-gray-500">
          GTA VI WORLD Admin Console
        </footer>
      </div>
    </main>
  );
}