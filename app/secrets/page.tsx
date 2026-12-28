import Link from "next/link";
import {
  Sparkles,
  Egg,
  MapPin,
  Package,
  PawPrint,
  Info,
  Trophy,
  Gamepad2,
  Compass,
  ArrowRight,
} from "lucide-react";

import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

const sections = [
  {
    number: "127",
    title: "Easter Eggs",
    description: "Explore hidden references, mysteries and surprising details.",
    href: "/secrets/easter-eggs",
    icon: Egg,
  },
  {
    number: "128",
    title: "Hidden Locations",
    description: "Discover secret places and lesser-known areas.",
    href: "/secrets/hidden-locations",
    icon: MapPin,
  },
  {
    number: "129",
    title: "Collectibles",
    description: "Explore collectible items and their discovery progress.",
    href: "/secrets/collectibles",
    icon: Package,
  },
  {
    number: "130",
    title: "Wildlife Database",
    description: "Explore the animals and wildlife documented in the game.",
    href: "/secrets/wildlife",
    icon: PawPrint,
  },
  {
    number: "131",
    title: "Animal Information",
    description: "Learn about animal species and their in-game information.",
    href: "/secrets/animals",
    icon: Info,
  },
  {
    number: "132",
    title: "Sports Activities",
    description: "Discover sports-related activities in the game.",
    href: "/secrets/sports",
    icon: Trophy,
  },
  {
    number: "133",
    title: "Mini-Games",
    description: "Explore available mini-games and their features.",
    href: "/secrets/mini-games",
    icon: Gamepad2,
  },
  {
    number: "134",
    title: "Side Activities",
    description: "Find additional activities beyond the main storyline.",
    href: "/secrets/side-activities",
    icon: Compass,
  },
  {
    number: "135",
    title: "Discovery Guides",
    description: "Explore organized guides for discovering the game world.",
    href: "/secrets/discovery-guides",
    icon: Sparkles,
  },
];

export default function SecretsPage() {
  return (
    <>
      <MainHeader />

      <main className="min-h-screen overflow-hidden">
        <section className="relative px-5 pb-20 pt-20 sm:px-8 sm:pt-28">
          <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-purple-600/15 blur-[140px]" />

          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-xs font-bold tracking-[0.2em] text-purple-300">
                <Sparkles size={15} />
                SECRETS & ACTIVITIES
              </div>

              <h1 className="text-4xl font-black tracking-tight text-[var(--foreground)] sm:text-6xl">
                Discover the
                <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-sky-400 bg-clip-text text-transparent">
                  Unknown World
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                Explore hidden discoveries, Easter eggs, wildlife,
                collectibles and activities across the world of GTA VI.
              </p>
            </div>

            <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {sections.map((section) => {
                const Icon = section.icon;

                return (
                  <Link
                    key={section.number}
                    href={section.href}
                    className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:bg-purple-500/5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="rounded-xl border border-purple-500/20 bg-purple-500/10 p-3 text-purple-400 transition group-hover:bg-purple-500/20">
                        <Icon size={23} />
                      </div>

                      <span className="text-xs font-bold tracking-widest text-slate-500">
                        STEP {section.number}
                      </span>
                    </div>

                    <h2 className="mt-6 text-xl font-bold text-[var(--foreground)]">
                      {section.title}
                    </h2>

                    <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">
                      {section.description}
                    </p>

                    <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-purple-400">
                      Explore Section
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="mt-14 rounded-2xl border border-sky-500/20 bg-sky-500/5 p-6 text-center sm:p-8">
              <Sparkles className="mx-auto text-sky-400" size={28} />

              <h2 className="mt-4 text-xl font-bold text-[var(--foreground)]">
                Keep Exploring
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                This is an independent fan-made information project.
                Discoveries and game details will be added as they are
                verified through reliable sources.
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