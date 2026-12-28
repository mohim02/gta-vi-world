import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

export default function JasonProfilePage() {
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
            <span>Jason Duval</span>
          </nav>

          <section className="character-profile-hero jason-profile-hero">
            <span className="game-section-label">
              GRAND THEFT AUTO VI
            </span>
            <h1>JASON DUVAL</h1>
            <p className="character-profile-subtitle">
              ONE OF THE TWO MAIN PROTAGONISTS
            </p>
            <p>
              Jason wants an easy life, but his past and present
              choices place him in a complicated world. His story
              becomes closely connected with Lucia Caminos.
            </p>
          </section>

          <section className="character-profile-content">
            <div className="character-profile-section">
              <span className="game-section-label">BIOGRAPHY</span>
              <h2>WHO IS JASON DUVAL?</h2>
              <p>
                Jason Duval is a central character in Grand Theft
                Auto VI. He lives in the state of Leonida and is
                connected to Lucia Caminos through a story shaped
                by trust, ambition and difficult decisions.
              </p>
            </div>

            <div className="character-profile-section">
              <span className="game-section-label">CHARACTER DETAILS</span>
              <h2>AT A GLANCE</h2>

              <div className="character-profile-facts">
                <div>
                  <span>FULL NAME</span>
                  <strong>Jason Duval</strong>
                </div>
                <div>
                  <span>CHARACTER ROLE</span>
                  <strong>Main Protagonist</strong>
                </div>
                <div>
                  <span>CONNECTED CHARACTER</span>
                  <strong>Lucia Caminos</strong>
                </div>
                <div>
                  <span>GAME</span>
                  <strong>Grand Theft Auto VI</strong>
                </div>
              </div>
            </div>

            <div className="character-profile-section">
              <span className="game-section-label">STORY CONNECTION</span>
              <h2>JASON & LUCIA</h2>
              <p>
                Jason and Lucia find themselves navigating a
                challenging world together. Their partnership is
                an important part of the GTA VI story.
              </p>
              <a
                className="character-profile-link"
                href="/characters/lucia"
              >
                EXPLORE LUCIA CAMINOS →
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