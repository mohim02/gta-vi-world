import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

const mainCharacters = [
  {
    name: "Jason Duval",
    role: "MAIN PROTAGONIST",
    description:
      "Jason wants an easy life, but his choices lead him into a world of unexpected challenges.",
    link: "/characters/jason",
    number: "01",
  },
  {
    name: "Lucia Caminos",
    role: "MAIN PROTAGONIST",
    description:
      "Lucia is determined to build a better future and faces a new chapter alongside Jason.",
    link: "/characters/lucia",
    number: "02",
  },
];

export default function CharactersPage() {
  return (
    <div className="min-h-screen">
      <MainHeader />

      <main className="characters-page">
        <div className="characters-container">
          <nav className="game-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <span>Characters</span>
          </nav>

          <section className="characters-hero">
            <span className="game-section-label">
              GTA VI CHARACTER DATABASE
            </span>
            <h1>MEET THE CHARACTERS</h1>
            <p>
              Explore the people, personalities and stories
              that shape the world of Grand Theft Auto VI.
              Discover the main protagonists and supporting cast.
            </p>
            <a href="#main-characters" className="characters-hero-link">
              EXPLORE CHARACTERS ↓
            </a>
          </section>

          <section
            className="characters-main-section"
            id="main-characters"
          >
            <div className="characters-section-heading">
              <span className="game-section-label">THE PROTAGONISTS</span>
              <h2>MAIN CHARACTERS</h2>
              <p>
                Get to know the two central characters of GTA VI.
              </p>
            </div>

            <div className="characters-grid">
              {mainCharacters.map((character) => (
                <article
                  className="character-card"
                  key={character.number}
                >
                  <div className="character-card-number">
                    {character.number}
                  </div>

                  <span className="game-section-label">
                    {character.role}
                  </span>

                  <h3>{character.name}</h3>

                  <p>{character.description}</p>

                  <a href={character.link}>
                    EXPLORE PROFILE →
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section className="characters-supporting-section">
            <span className="game-section-label">
              BEYOND THE PROTAGONISTS
            </span>
            <h2>SUPPORTING CHARACTERS</h2>
            <p>
              The world of Leonida includes many other people
              whose stories and roles add depth to the experience.
              More character profiles will be added as reliable
              official information becomes available.
            </p>
            <div className="characters-coming-soon">
              SUPPORTING CHARACTER DATABASE — COMING SOON
            </div>
          </section>

          <section className="characters-discover-section">
            <h2>DISCOVER THE WORLD OF GTA VI</h2>
            <p>
              Explore the locations, gameplay and stories
              connected to the characters.
            </p>

            <div className="characters-discover-links">
              <a href="/game/story">GAME STORY →</a>
              <a href="/game/leonida">EXPLORE LEONIDA →</a>
              <a href="/game/faq">GTA VI FAQ →</a>
            </div>
          </section>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}