
import Link from "next/link";
import MainHeader from "@/components/layout/MainHeader";
import { characterCategories } from "@/data/characters/categories";
import {
  Users,
  UserRound,
  Swords,
  History,
  UsersRound,
  ArrowRight,
} from "lucide-react";

const iconMap = {
  users: Users,
  "user-round": UserRound,
  swords: Swords,
  history: History,
  "users-round": UsersRound,
};

export default function CharacterCategoriesPage() {
  return (
    <>
      <MainHeader />
    <main className="character-categories-page min-h-screen px-5 py-16 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
            GTA VI WORLD / CHARACTERS
          </span>

          <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            Character Categories
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400">
            Explore the known characters of Grand Theft Auto VI.
            Discover their backgrounds, roles, and connections
            throughout the game world.
          </p>
        </div>

        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">
            Explore Categories
          </h2>

          <span className="text-sm text-slate-500">
            {characterCategories.length} Categories
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {characterCategories.map((category) => {
            const Icon =
              iconMap[category.icon as keyof typeof iconMap];

            return (
              <Link
                key={category.id}
                href={`/characters/categories/${category.slug}`}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:bg-purple-500/[0.06]"
              >
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-400 transition-colors group-hover:bg-purple-500/20">
                  <Icon size={27} />
                </div>

                <h3 className="text-xl font-bold text-white">
                  {category.name}
                </h3>

                <p className="mt-3 min-h-14 text-sm leading-7 text-slate-400">
                  {category.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-purple-400">
                  Explore Category
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
    </>
  );
}
