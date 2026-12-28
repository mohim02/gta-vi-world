import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

export default function LuciaProfilePage() {
  return (
    <div className="min-h-screen">
      <MainHeader />

      <main className="character-profile-page">
        <div className="character-profile-container">
          <nav className="game-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/characters">Characters</a>
            <span>/</span>
            <span>Lucia Caminos</span>
          </nav>

          <section className="character-profile-hero lucia-profile-hero">
            <span className="game-section-label">
              GRAND THEFT AUTO VI
            </span>
            <h1>LUCIA CAMINOS</h1>
            <p className="character-profile-subtitle">
              ONE OF THE TWO MAIN PROTAGONISTS
            </p>
            <p>
              Lucia Caminos is one of the central characters
              in GTA VI. Determined to shape her own future,
              she faces the challenges of Leonida alongside Jason Duval.
            </p>
          </section>

          <section className="character-profile-content">
            <div className="character-profile-section">
              <span className="game-section-label">BIOGRAPHY</span>
              <h2>WHO IS LUCIA CAMINOS?</h2>
              <p>
                Lucia Caminos is a main protagonist in Grand Theft
                Auto VI. Her story explores ambition, difficult
                choices and the pursuit of a better future.
                Her journey is closely connected with Jason Duval.
              </p>
            </div>

            <div className="character-profile-section">
              <span className="game-section-label">CHARACTER DETAILS</span>
              <h2>AT A GLANCE</h2>

              <div className="character-profile-facts">
                <div>
                  <span>FULL NAME</span>
                  <strong>Lucia Caminos</strong>
                </div>
                <div>
                  <span>CHARACTER ROLE</span>
                  <strong>Main Protagonist</strong>
                </div>
                <div>
                  <span>CONNECTED CHARACTER</span>
                  <strong>Jason Duval</strong>
                </div>
                <div>
                  <span>GAME</span>
                  <strong>Grand Theft Auto VI</strong>
                </div>
              </div>
            </div>

            <div className="character-profile-section">
              <span className="game-section-label">STORY CONNECTION</span>
              <h2>LUCIA & JASON</h2>
              <p>
                Lucia and Jason share a connected journey through
                the world of Leonida. Their relationship and
                decisions are central to the GTA VI narrative.
              </p>
              <a
                className="character-profile-link"
                href="/characters/jason"
              >
                EXPLORE JASON DUVAL →
              </a>
            </div>
          </section>

          <section className="character-profile-note">
            <p>
              This profile focuses on publicly revealed information.
              Additional details will be added when reliable official
              information becomes available.
            </p>
            <a href="/characters">← BACK TO CHARACTERS</a>
          </section>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}