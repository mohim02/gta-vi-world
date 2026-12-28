"use client";

import { useState } from "react";
import Link from "next/link";
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

const characters = [
  {
    name: "Jason Duval",
    category: "Main Character",
    description: "One of the two central protagonists of GTA VI.",
    href: "/characters/jason",
  },
  {
    name: "Lucia Caminos",
    category: "Main Character",
    description: "One of the two central protagonists of GTA VI.",
    href: "/characters/lucia",
  },
  {
    name: "Cal Hampton",
    category: "Supporting Character",
    description: "A member of the supporting cast.",
    href: "/characters/supporting",
  },
  {
    name: "Boobie Ike",
    category: "Supporting Character",
    description: "A member of the supporting cast.",
    href: "/characters/supporting",
  },
  {
    name: "Dre'Quan Priest",
    category: "Supporting Character",
    description: "A member of the supporting cast.",
    href: "/characters/supporting",
  },
  {
    name: "Real Dimez",
    category: "Supporting Characters",
    description: "A character duo in the supporting cast.",
    href: "/characters/supporting",
  },
  {
    name: "Raul Bautista",
    category: "Supporting Character",
    description: "A member of the supporting cast.",
    href: "/characters/supporting",
  },
  {
    name: "Brian Heder",
    category: "Supporting Character",
    description: "A member of the supporting cast.",
    href: "/characters/supporting",
  },
];

export default function CharacterSearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");

  const filteredCharacters = characters.filter((character) => {
    const matchesSearch =
      character.name.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      category === "All" || character.category.includes(category);

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <MainHeader />

      <main className="character-search-page">
        <div className="character-search-container">
          <section className="character-search-hero">
            <span className="section-eyebrow">CHARACTER DATABASE</span>
            <h1>Search Characters</h1>
            <p>
              Find and explore the known characters of Grand Theft Auto VI.
            </p>
          </section>

          <section className="character-search-tools">
            <label htmlFor="character-search-input">
              Search by character name
            </label>

            <input
              id="character-search-input"
              type="search"
              placeholder="Enter a character name..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />

            <div className="character-search-filters">
              <button
                type="button"
                className={category === "All" ? "active" : ""}
                onClick={() => setCategory("All")}
              >
                All Characters
              </button>

              <button
                type="button"
                className={category === "Main Character" ? "active" : ""}
                onClick={() => setCategory("Main Character")}
              >
                Main Characters
              </button>

              <button
                type="button"
                className={category === "Supporting Character" ? "active" : ""}
                onClick={() => setCategory("Supporting Character")}
              >
                Supporting Cast
              </button>
            </div>
          </section>

          <section className="character-search-results">
            <div className="character-search-results-heading">
              <h2>Search Results</h2>
              <span>{filteredCharacters.length} characters found</span>
            </div>

            {filteredCharacters.length > 0 ? (
              <div className="character-search-grid">
                {filteredCharacters.map((character) => (
                  <article
                    className="character-search-card"
                    key={character.name}
                  >
                    <span>{character.category}</span>
                    <h3>{character.name}</h3>
                    <p>{character.description}</p>
                    <Link href={character.href}>View Character →</Link>
                  </article>
                ))}
              </div>
            ) : (
              <div className="character-search-empty">
                <h3>No Characters Found</h3>
                <p>Try another character name or category.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm("");
                    setCategory("All");
                  }}
                >
                  Clear Search
                </button>
              </div>
            )}
          </section>

          <div className="character-search-back">
            <Link href="/characters">← Back to Characters</Link>
          </div>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}