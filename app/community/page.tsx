import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  Users,
  MessagesSquare,
  ShieldCheck,
  Gamepad2,
  Newspaper,
  Lightbulb,
  Trophy,
} from "lucide-react";

import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import Discussions from "@/components/community/Discussions";
import Polls from "@/components/community/Polls";
import Quizzes from "@/components/community/Quizzes";
import ModeratorPanel from "@/components/community/ModeratorPanel";
const communityTopics = [
  {
    title: "General Discussions",
    description: "Talk about GTA VI, share your thoughts and connect with other fans.",
    icon: MessagesSquare,
    color: "purple",
  },
  {
    title: "Game Updates",
    description: "Discuss announcements, updates and verified game information.",
    icon: Newspaper,
    color: "blue",
  },
  {
    title: "Tips & Strategies",
    description: "Exchange gameplay knowledge, helpful tips and strategies.",
    icon: Lightbulb,
    color: "pink",
  },
  {
    title: "Challenges & Polls",
    description: "Share opinions and take part in community activities.",
    icon: Trophy,
    color: "amber",
  },
];

export default function CommunityPage() {
  return (
    <>
      <MainHeader />

      <main className="community-page min-h-screen ambient-background px-4 py-16">
        
        <div className="mx-auto max-w-7xl">
          <section className="relative mb-14 overflow-hidden rounded-3xl border border-purple-500/20 bg-gradient-to-br from-purple-950/50 via-[#101421] to-blue-950/40 p-8 shadow-2xl sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-purple-600/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="relative z-10 max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-sm font-semibold text-purple-300">
                <Users size={16} />
                GTA VI WORLD COMMUNITY
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                Connect. Discuss.
                <span className="mt-2 block bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                  Explore Together.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Welcome to the GTA VI WORLD Community. A place for fans to
                share ideas, discuss the game, exchange knowledge and connect
                with fellow players.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/en/login?redirect=%2Fen%2Fcommunity"
                  className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-500"
                >
                  Join the Community
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/en/"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-slate-200 transition hover:bg-white/10"
                >
                  Explore Website
                </Link>
              </div>
            </div>
          </section>

          <section className="mb-14">
            <div className="mb-7">
              <p className="text-sm font-semibold uppercase tracking-widest text-purple-400">
                Community Hub
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Explore Community Topics
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                Discover the different areas where community conversations
                will take place.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {communityTopics.map((topic) => {
                const Icon = topic.icon;

                return (
                  <div
                    key={topic.title}
                    className="group rounded-2xl border border-white/10 bg-[#101421]/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:bg-[#171D2D]"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-400 transition group-hover:bg-purple-500/20">
                      <Icon size={23} />
                    </div>

                    <h3 className="text-lg font-bold text-white">
                      {topic.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {topic.description}
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-purple-400">
                      Community Area
                      <ArrowRight size={16} />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="mb-14">
  <Discussions />
</section>
<section className="mb-14">
  <Polls />
</section>
<section className="mb-14">
  <Quizzes />
</section>
<section className="mb-14">
  <ModeratorPanel />
</section>
<section className="mb-14 rounded-2xl border border-white/10 bg-[#101421]/80 p-7">
  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
    <ShieldCheck size={22} />
  </div>

  <h2 className="text-xl font-bold text-white">
    A Respectful Community
  </h2>

  <p className="mt-3 text-sm leading-7 text-slate-400">
    Our goal is to maintain a friendly, helpful and respectful
    environment for every GTA VI fan.
  </p>

  <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-emerald-400">
    <Gamepad2 size={16} />
    Built for the community
  </p>
</section>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}