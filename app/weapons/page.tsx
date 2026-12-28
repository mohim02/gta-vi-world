import Link from "next/link";
import {
  Shield,
  Database,
  Layers,
  Info,
  Package,
  GitCompareArrows,
  BookOpen,
  MapPin,
  ArrowRight,
  LockKeyhole,
} from "lucide-react";

import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

const sections = [
  {
    number: "107",
    title: "Weapons Database",
    description: "Explore the game's documented weapon encyclopedia.",
    icon: Database,
    href: "/weapons/database",
  },
  {
    number: "108",
    title: "Weapon Categories",
    description: "Browse general weapon classification groups.",
    icon: Layers,
    href: "/weapons/categories",
  },
  {
    number: "109",
    title: "Weapon Information",
    description: "Read verified, non-operational game information.",
    icon: Info,
    href: "/weapons/information",
  },
  {
    number: "110",
    title: "Equipment Database",
    description: "Explore documented in-game equipment.",
    icon: Package,
    href: "/weapons/equipment",
  },
  {
    number: "111",
    title: "Weapon Comparison",
    description: "Compare verified, non-operational game attributes.",
    icon: GitCompareArrows,
    href: "/weapons/comparison",
  },
  {
    number: "112",
    title: "Weapon-related Guides",
    description: "Browse safe game encyclopedia guides and references.",
    icon: BookOpen,
    href: "/weapons/guides",
  },
  {
    number: "113",
    title: "Equipment Locations",
    description: "Discover locations only when supported by reliable sources.",
    icon: MapPin,
    href: "/weapons/locations",
  },
];

export default function WeaponsPage() {
  return (
    <>
      <MainHeader />

      <main className="min-h-screen">
        <section className="relative overflow-hidden border-b border-[var(--border)]">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-purple-600/15 via-transparent to-blue-500/10" />

          <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-500/10 text-purple-400">
                <Shield size={32} />
              </div>

              <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-purple-400">
                GTA VI WORLD / DATABASE 06
              </p>

              <h1 className="text-4xl font-black tracking-tight text-[var(--foreground)] sm:text-6xl">
                Weapons & Equipment
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                Explore the documented weapons and equipment encyclopedia
                for Grand Theft Auto VI. Information will be added as
                reliable game sources become available.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <span className="rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-xs font-semibold text-purple-300">
                  Verified Information
                </span>
                <span className="rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-xs font-semibold text-sky-300">
                  Game Encyclopedia
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <div className="mb-10">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-purple-400">
              Explore Database
            </p>
            <h2 className="text-3xl font-black text-[var(--foreground)]">
              Weapons & Equipment Hub
            </h2>
            <p className="mt-3 text-sm text-slate-400">
              Navigate through all eight sections of this database.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((section) => {
              const Icon = section.icon;

              return (
                <Link
                  key={section.number}
                  href={section.href}
                  className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-500/40"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 transition group-hover:bg-purple-500/20">
                      <Icon size={24} />
                    </div>

                    <span className="text-xs font-bold tracking-widest text-slate-500">
                      STEP {section.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[var(--foreground)]">
                    {section.title}
                  </h3>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">
                    {section.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-bold text-purple-400">
                    Explore Section
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
          <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-500/10 text-slate-400">
              <LockKeyhole size={24} />
            </div>

            <div>
              <h3 className="font-bold text-[var(--foreground)]">
                Information Accuracy & Safety
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                This independent fan encyclopedia focuses on verified
                in-game information. Unconfirmed details will not be
                presented as facts. No real-world weapon-use instructions
                are provided.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}