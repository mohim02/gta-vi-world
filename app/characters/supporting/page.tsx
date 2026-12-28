import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

const supportingCharacters = [
  {
    number: "01",
    name: "Cal Hampton",
    role: "JASON'S FRIEND",
    description:
      "Cal is a friend of Jason and an associate of Brian Heder. He prefers a quiet life away from the spotlight.",
    category: "LEONIDA CONNECTIONS",
  },
  {
    number: "02",
    name: "Boobie Ike",
    role: "VICE CITY FIGURE",
    description:
      "Boobie is a well-known Vice City personality with interests in real estate, entertainment and music.",
    category: "VICE CITY",
  },
  {
    number: "03",
    name: "Dre'Quan Priest",
    role: "MUSIC INDUSTRY",
    description:
      "Dre'Quan is a music entrepreneur working with Boobie Ike on the Only Raw Records label.",
    category: "MUSIC SCENE",
  },
  {
    number: "04",
    name: "Real Dimez",
    role: "MUSIC DUO",
    description:
      "Real Dimez is a rap duo made up of longtime friends Bae-Luxe and Roxy, building their presence in Vice City.",
    category: "MUSIC SCENE",
  },
  {
    number: "05",
    name: "Raul Bautista",
    role: "SUPPORTING CHARACTER",
    description:
      "Raul is an experienced character known for his confidence, ambition and appetite for risk.",
    category: "LEONIDA CONNECTIONS",
  },
  {
    number: "06",
    name: "Brian Heder",
    role: "JASON'S ASSOCIATE",
    description:
      "Brian is an established figure in the Leonida Keys and has a connection to Jason's life there.",
    category: "LEONIDA KEYS",
  },
];

export default function SupportingCharactersPage() {
  return (
    <div className="min-h-screen">
      <MainHeader />

      <main className="supporting-page">
        <div className="supporting-container">
          <nav className="game-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/characters">Characters</a>
            <span>/</span>
            <span>Supporting Characters</span>
          </nav>

          <section className="supporting-hero">
            <span className="game-section-label">
              GTA VI CHARACTER DATABASE
            </span>
            <h1>THE SUPPORTING CAST</h1>
            <p>
              Meet the personalities who help shape the world
              of Leonida and the stories surrounding Jason and Lucia.
            </p>
            <a href="#supporting-list">
              EXPLORE THE CAST ↓
            </a>
          </section>

          <section
            className="supporting-list-section"
            id="supporting-list"
          >
            <div className="supporting-heading">
              <span className="game-section-label">
                INTRODUCED BY ROCKSTAR GAMES
              </span>
              <h2>MEET THE CHARACTERS</h2>
              <p>
                Explore the officially introduced supporting
                character profiles of Grand Theft Auto VI.
              </p>
            </div>

            <div className="supporting-grid">
              {supportingCharacters.map((character) => (
                <article
                  className="supporting-card"
                  key={character.number}
                >
                  <div className="supporting-card-top">
                    <span className="supporting-number">
                      {character.number}
                    </span>
                    <span className="supporting-category">
                      {character.category}
                    </span>
                  </div>

                  <span className="game-section-label">
                    {character.role}
                  </span>

                  <h3>{character.name}</h3>

                  <p>{character.description}</p>

                  <div className="supporting-card-footer">
                    OFFICIAL CHARACTER PROFILE
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="supporting-note">
            <span className="game-section-label">
              INFORMATION POLICY
            </span>
            <h2>FACTS OVER RUMORS</h2>
            <p>
              This database focuses on publicly introduced
              characters. Unverified identities and rumors
              are intentionally excluded.
            </p>
            <a
              href="https://www.rockstargames.com/VI"
              target="_blank"
              rel="noreferrer"
            >
              VISIT ROCKSTAR GAMES →
            </a>
          </section>

          <section className="supporting-back">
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