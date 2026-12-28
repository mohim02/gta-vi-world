import Link from "next/link";
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import {
  Compass,
  Trophy,
  BriefcaseBusiness,
  Zap,
  PackageSearch,
  MapPin,
  BookOpen,
  Search,
  ArrowRight,
} from "lucide-react";

const activityCategories = [
  {
    title: "Hobbies",
    description: "Explore recreational activities and personal interests.",
    href: "/activities/hobbies",
    icon: Compass,
    number: "01",
  },
  {
    title: "Sports Activities",
    description: "Discover sports and competitive activities.",
    href: "/activities/sports",
    icon: Trophy,
    number: "02",
  },
  {
    title: "Business Activities",
    description: "Explore business-related opportunities and activities.",
    href: "/activities/business",
    icon: BriefcaseBusiness,
    number: "03",
  },
  {
    title: "Random Events",
    description: "Learn about unexpected encounters and events.",
    href: "/activities/random-events",
    icon: Zap,
    number: "04",
  },
  {
    title: "Collectibles",
    description: "Track collectible items and discovery progress.",
    href: "/activities/collectibles",
    icon: PackageSearch,
    number: "05",
  },
  {
    title: "Hidden Discoveries",
    description: "Explore secrets and interesting discoveries.",
    href: "/activities/discoveries",
    icon: Search,
    number: "06",
  },
  {
    title: "Activity Locations",
    description: "Find activity-related locations across Leonida.",
    href: "/activities/locations",
    icon: MapPin,
    number: "07",
  },
  {
    title: "Activity Guides",
    description: "Read guides and helpful activity information.",
    href: "/activities/guides",
    icon: BookOpen,
    number: "08",
  },
];

export default function ActivitiesPage() {
  return (
    <div className="min-h-screen">
      <MainHeader />

      <main className="mx-auto max-w-7xl px-5 pb-24 pt-16 sm:px-8">
        <section className="relative overflow-hidden rounded-3xl border border-purple-500/20 bg-gradient-to-br from-purple-950/60 via-slate-950 to-slate-950 p-8 sm:p-14">
          <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-purple-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative max-w-3xl">
            <span className="inline-flex rounded-full border border-purple-400/30 bg-purple-400/10 px-4 py-2 text-xs font-bold tracking-widest text-purple-300">
              EXPLORE LEONIDA
            </span>

            <h1 className="mt-6 text-4xl font-black tracking-tight text-white sm:text-6xl">
              Activities &{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Experiences
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Discover activities, hobbies, events, collectibles and hidden
              discoveries throughout the world of GTA VI.
            </p>

            <Link
              href="/activities/guides"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-purple-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-purple-500"
            >
              Explore Activity Guides
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        <section className="mt-16">
          <div className="mb-8">
            <span className="text-xs font-bold tracking-widest text-purple-400">
              ACTIVITY DATABASE
            </span>
            <h2 className="mt-3 text-3xl font-black text-[var(--foreground)]">
              Explore Categories
            </h2>
            <p className="mt-3 text-sm text-slate-400">
              Browse different activity categories and discovery resources.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {activityCategories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  key={category.number}
                  href={category.href}
                  className="group rounded-2xl border border-purple-500/15 bg-[var(--card)] p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:shadow-xl hover:shadow-purple-950/20"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 transition group-hover:bg-purple-500/20">
                      <Icon size={23} />
                    </div>

                    <span className="text-xs font-bold text-slate-500">
                      {category.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[var(--foreground)]">
                    {category.title}
                  </h3>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">
                    {category.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-xs font-bold text-purple-400">
                    Explore Category
                    <ArrowRight
                      size={15}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mt-16 rounded-2xl border border-purple-500/15 bg-[var(--card)] p-7 sm:p-10">
          <h2 className="text-2xl font-black text-[var(--foreground)]">
            Discover More
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
            This database will grow as reliable GTA VI activity information
            becomes available. Unconfirmed information will be clearly
            identified.
          </p>
        </section>

        <p className="mt-8 text-xs leading-6 text-slate-500">
          GTA VI WORLD is an independent fan-made information project and is
          not affiliated with Rockstar Games.
        </p>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}