import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

export default function ReleasePage() {
  return (
    <div className="min-h-screen">
      <MainHeader />

      <main className="game-release-page">
        <div className="game-release-container">
          <nav className="game-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/game">Game Overview</a>
            <span>/</span>
            <span>Release Information</span>
          </nav>

          <section className="game-release-hero">
            <span className="game-section-label">OFFICIAL RELEASE</span>
            <h1>THE WAIT IS OVER</h1>
            <p>
              Grand Theft Auto VI has officially launched.
              Discover its release date and confirmed platform information.
            </p>
            <div className="game-release-status">NOW AVAILABLE</div>
          </section>

          <section className="game-release-details">
            <article className="game-release-date-card">
              <span className="game-section-label">GLOBAL RELEASE DATE</span>
              <h2>19</h2>
              <h3>NOVEMBER 2026</h3>
              <p>Thursday</p>
            </article>

            <div className="game-release-info-card">
              <span className="game-section-label">SUPPORTED PLATFORMS</span>
              <h2>PlayStation 5</h2>
              <p>Available on PlayStation 5.</p>

              <h2>Xbox Series X|S</h2>
              <p>Available on Xbox Series X and Xbox Series S.</p>

              <a href="/game/platforms">
                Explore Platforms →
              </a>
            </div>
          </section>

          <section className="game-release-note">
            <h2>What About the PC Version?</h2>
            <p>
              Rockstar Games has not officially announced a PC release
              for Grand Theft Auto VI. We will update this page if
              official information becomes available.
            </p>
          </section>

          <section className="game-release-official">
            <h2>Official Rockstar Announcement</h2>
            <p>
              Read the original launch announcement and get the
              latest confirmed information directly from Rockstar Games.
            </p>
            <a
              href="https://www.rockstargames.com/newswire/article/39akk424a9oo53/grand-theft-auto-vi-now-available"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read Official Announcement →
            </a>
          </section>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}