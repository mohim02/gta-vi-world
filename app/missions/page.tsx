import Link from "next/link";
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import {
  BookOpen,
  Target,
  Route,
  Trophy,
  Search,
  ShieldAlert,
  Compass,
  ArrowRight,
} from "lucide-react";

const missionFeatures = [
  {
    number: "01",
    title: "Story Missions",
    description: "Explore the main storyline missions of GTA VI.",
    icon: BookOpen,
    href: "/missions/story",
  },
  {
    number: "02",
    title: "Mission Categories",
    description: "Browse missions by their category and type.",
    icon: Compass,
    href: "/missions/categories",
  },
  {
    number: "03",
    title: "Mission Objectives",
    description: "Understand the objectives and requirements.",
    icon: Target,
    href: "/missions/objectives",
  },
  {
    number: "04",
    title: "Step-by-Step Walkthrough",
    description: "Follow detailed guides to understand each mission.",
    icon: Route,
    href: "/missions/walkthrough",
  },
  {
    number: "05",
    title: "Completion Tips",
    description: "Find useful tips for completing missions.",
    icon: Trophy,
    href: "/missions/tips",
  },
  {
    number: "06",
    title: "Side Missions",
    description: "Discover optional activities and side content.",
    icon: Compass,
    href: "/missions/side-missions",
  },
];

export default function MissionsPage() {
  return (
    <div className="min-h-screen">
      <MainHeader />

      <main className="mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-8">
        <section className="relative overflow-hidden rounded-3xl border border-purple-500/20 bg-gradient-to-br from-[#171329] via-[#101421] to-[#101c2c] px-6 py-16 text-center sm:px-12">
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-purple-600/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-blue-500/15 blur-3xl" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-xs font-bold tracking-[0.2em] text-purple-300">
              <BookOpen size={14} />
              GTA VI MISSION CENTER
            </span>

            <h1 className="mt-7 text-4xl font-black tracking-tight text-white sm:text-6xl">
              MISSIONS & STORY
              <span className="mt-2 block bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                WALKTHROUGH
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Explore the story, understand mission objectives, and discover
              helpful walkthroughs for your journey through Leonida.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/missions/story"
                className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-purple-500"
              >
                Explore Missions
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/missions/search"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <Search size={17} />
                Search Missions
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <div className="mb-8">
            <span className="text-xs font-bold tracking-[0.25em] text-purple-400">
              MISSION DATABASE
            </span>
            <h2 className="mt-3 text-3xl font-black text-[var(--foreground)]">
              Explore Mission Guides
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
              Find mission information, objectives, walkthroughs, and useful
              completion guidance in one place.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {missionFeatures.map((feature) => {
              const Icon = feature.icon;

              return (
                <Link
                  key={feature.number}
                  href={feature.href}
                  className="group rounded-2xl border border-purple-500/15 bg-[var(--card)] p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-950/20"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl bg-purple-500/10 p-3 text-purple-400">
                      <Icon size={25} />
                    </div>
                    <span className="text-sm font-bold text-slate-500">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[var(--foreground)]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">
                    {feature.description}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-purple-400">
                    EXPLORE
                    <ArrowRight
                      size={15}
                      className="transition group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6">
          <div className="flex items-start gap-4">
            <ShieldAlert
              size={24}
              className="mt-1 shrink-0 text-amber-400"
            />
            <div>
              <h3 className="font-bold text-[var(--foreground)]">
                Spoiler Awareness
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Mission walkthroughs may contain story spoilers. We will
                clearly identify spoiler-sensitive content before displaying
                detailed story information.
              </p>
            </div>
          </div>
        </section>

        <p className="mt-10 text-center text-xs leading-6 text-slate-500">
          GTA VI WORLD is an independent fan-made project and is not affiliated
          with or endorsed by Rockstar Games.
        </p>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}