import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

const biographies = [
  {
    number: "01",
    name: "Jason Duval",
    role: "MAIN PROTAGONIST",
    description:
      "Jason wants an easy life, but his past and present choices lead him into a complicated world. His journey is closely connected with Lucia Caminos.",
    link: "/characters/jason",
    linkText: "READ JASON'S BIOGRAPHY",
  },
  {
    number: "02",
    name: "Lucia Caminos",
    role: "MAIN PROTAGONIST",
    description:
      "Lucia is determined to build a better future. Her journey through Leonida and her connection with Jason form a central part of GTA VI.",
    link: "/characters/lucia",
    linkText: "READ LUCIA'S BIOGRAPHY",
  },
];

export default function CharacterBiographyPage() {
  return (
    <div className="min-h-screen">
      <MainHeader />

      <main className="biography-page">
        <div className="biography-container">
          <nav className="game-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/characters">Characters</a>
            <span>/</span>
            <span>Biographies</span>
          </nav>

          <section className="biography-hero">
            <span className="game-section-label">
              GTA VI CHARACTER DATABASE
            </span>
            <h1>CHARACTER BIOGRAPHIES</h1>
            <p>
              Discover the backgrounds, personalities and
              story connections of the characters who shape
              Grand Theft Auto VI.
            </p>
            <a href="#biography-list">
              EXPLORE BIOGRAPHIES ↓
            </a>
          </section>

          <section
            className="biography-list-section"
            id="biography-list"
          >
            <div className="biography-heading">
              <span className="game-section-label">
                THE CENTRAL FIGURES
              </span>
              <h2>MEET THE PROTAGONISTS</h2>
              <p>
                Explore the available biography pages for
                the two main characters.
              </p>
            </div>

            <div className="biography-grid">
              {biographies.map((character) => (
                <article
                  className="biography-card"
                  key={character.number}
                >
                  <span className="biography-number">
                    {character.number}
                  </span>

                  <span className="game-section-label">
                    {character.role}
                  </span>

                  <h3>{character.name}</h3>

                  <p>{character.description}</p>

                  <a href={character.link}>
                    {character.linkText} →
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section className="biography-supporting">
            <span className="game-section-label">
              THE WIDER CAST
            </span>
            <h2>SUPPORTING CHARACTER BIOGRAPHIES</h2>
            <p>
              The supporting cast adds more personalities
              and connections to the world of Leonida.
              Explore the currently available character list.
            </p>
            <a href="/characters/supporting">
              EXPLORE SUPPORTING CHARACTERS →
            </a>
          </section>

          <section className="biography-policy">
            <h2>BUILT ON VERIFIED INFORMATION</h2>
            <p>
              Character biographies will be expanded as
              reliable information becomes available.
              Unconfirmed rumors and invented backstories
              are not presented as facts.
            </p>
            <a href="/characters">
              ← BACK TO CHARACTER DATABASE
            </a>
          </section>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}