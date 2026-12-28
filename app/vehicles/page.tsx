import Link from "next/link";
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import {
  Car,
  Bike,
  Ship,
  Plane,
  Gauge,
  MapPin,
  GitCompareArrows,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const vehicleCategories = [
  {
    id: "cars",
    title: "Cars",
    description: "Explore cars, sports cars, supercars and more.",
    icon: Car,
    number: "01",
  },
  {
    id: "motorcycles",
    title: "Motorcycles",
    description: "Discover motorcycles and two-wheeled vehicles.",
    icon: Bike,
    number: "02",
  },
  {
    id: "boats",
    title: "Boats",
    description: "Explore boats and water-based vehicles.",
    icon: Ship,
    number: "03",
  },
  {
    id: "aircraft",
    title: "Aircraft",
    description: "Discover aircraft and flying vehicles.",
    icon: Plane,
    number: "04",
  },
];

const vehicleTools = [
  {
    title: "Vehicle Specifications",
    description: "Explore available performance and vehicle details.",
    icon: Gauge,
    number: "103",
  },
  {
    title: "Vehicle Locations",
    description: "Learn where vehicles can be discovered in the game.",
    icon: MapPin,
    number: "104",
  },
  {
    title: "Vehicle Comparison",
    description: "Compare vehicle details side by side.",
    icon: GitCompareArrows,
    number: "105",
  },
];

export default function VehiclesPage() {
  return (
    <div className="min-h-screen">
      <MainHeader />

      <main>
        <section className="relative overflow-hidden border-b border-purple-500/15 bg-gradient-to-br from-[#171329] via-[#101421] to-[#081522] px-5 py-20 sm:px-8 sm:py-28">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-purple-600/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/10 px-4 py-2 text-xs font-bold tracking-[0.2em] text-purple-300">
                <Sparkles size={14} />
                GTA VI VEHICLE DATABASE
              </span>

              <h1 className="mt-7 text-4xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">
                EXPLORE THE
                <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-sky-400 bg-clip-text text-transparent">
                  VEHICLE WORLD
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                Discover the vehicles of GTA VI. Explore different vehicle
                categories, learn about specifications, find locations and
                compare your favorites.
              </p>

              <Link
                href="#vehicle-categories"
                className="mt-9 inline-flex items-center gap-3 rounded-xl bg-purple-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-purple-500"
              >
                EXPLORE VEHICLES
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-16 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
              {vehicleCategories.map((category) => {
                const Icon = category.icon;

                return (
                  <div key={category.id} className="flex items-center gap-3">
                    <Icon className="text-purple-400" size={23} />
                    <div>
                      <p className="text-sm font-bold text-white">
                        {category.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        Vehicle category
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="vehicle-categories"
          className="mx-auto max-w-7xl px-5 py-20 sm:px-8"
        >
          <div className="mb-10">
            <span className="text-xs font-bold tracking-[0.25em] text-purple-400">
              EXPLORE DATABASE
            </span>
            <h2 className="mt-3 text-3xl font-black text-[var(--foreground)] sm:text-4xl">
              VEHICLE CATEGORIES
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
              Browse the main vehicle categories and explore the different
              types of transportation featured in GTA VI.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {vehicleCategories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  key={category.id}
                  href={`#${category.id}`}
                  className="group rounded-2xl border border-purple-500/15 bg-[var(--card)] p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:bg-purple-500/5"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl bg-purple-500/10 p-3 text-purple-400 transition group-hover:bg-purple-500/20">
                      <Icon size={27} />
                    </div>
                    <span className="text-xs font-bold text-slate-500">
                      {category.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-[var(--foreground)]">
                    {category.title}
                  </h3>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">
                    {category.description}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-purple-400">
                    EXPLORE CATEGORY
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

        <section className="border-y border-purple-500/10 bg-[var(--card)]/40 px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10">
              <span className="text-xs font-bold tracking-[0.25em] text-purple-400">
                VEHICLE INTELLIGENCE
              </span>
              <h2 className="mt-3 text-3xl font-black text-[var(--foreground)] sm:text-4xl">
                MORE TO EXPLORE
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
                Discover useful vehicle information and tools as the database
                grows.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {vehicleTools.map((tool) => {
                const Icon = tool.icon;

                return (
                  <article
                    key={tool.number}
                    className="rounded-2xl border border-purple-500/15 bg-[var(--card)] p-6"
                  >
                    <div className="flex items-center justify-between">
                      <div className="rounded-xl bg-sky-500/10 p-3 text-sky-400">
                        <Icon size={25} />
                      </div>
                      <span className="text-xs font-bold text-slate-500">
                        STEP {tool.number}
                      </span>
                    </div>

                    <h3 className="mt-6 text-lg font-bold text-[var(--foreground)]">
                      {tool.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-slate-400">
                      {tool.description}
                    </p>

                    <span className="mt-5 inline-block text-xs font-bold text-purple-400">
                      COMING SOON
                    </span>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 text-center sm:px-8">
          <p className="text-xs leading-6 text-slate-500">
            GTA VI WORLD is an independent fan-made project and is not
            affiliated with or endorsed by Rockstar Games.
            Vehicle information will be added as reliable details become
            available.
          </p>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}