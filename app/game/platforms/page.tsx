import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

export default function PlatformsPage() {
  return (
    <div className="min-h-screen">
      <MainHeader />

      <main className="game-platforms-page">
        <div className="game-platforms-container">
          <nav className="game-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/game">Game Overview</a>
            <span>/</span>
            <span>Platforms</span>
          </nav>

          <section className="game-platforms-hero">
            <span className="game-section-label">GTA VI — PLATFORMS</span>
            <h1>CHOOSE YOUR PLATFORM</h1>
            <p>
              Discover the officially supported platforms for Grand Theft Auto VI
              and find out where you can experience the world of Leonida.
            </p>
          </section>

          <section className="game-platforms-content">
            <div className="game-platforms-grid">
              <article className="game-platform-card">
                <div className="game-platform-icon">PS5</div>
                <span className="game-section-label">PLAYSTATION</span>
                <h2>PlayStation 5</h2>
                <p>
                  Grand Theft Auto VI is available on PlayStation 5.
                  Visit Rockstar Games for official game information.
                </p>
                <a
                  href="https://www.playstation.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  PlayStation Official Website →
                </a>
              </article>

              <article className="game-platform-card">
                <div className="game-platform-icon">X|S</div>
                <span className="game-section-label">MICROSOFT XBOX</span>
                <h2>Xbox Series X|S</h2>
                <p>
                  Grand Theft Auto VI is available on Xbox Series X
                  and Xbox Series S.
                </p>
                <a
                  href="https://www.xbox.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Xbox Official Website →
                </a>
              </article>
            </div>

            <div className="game-platform-note">
              <h2>What About PC?</h2>
              <p>
                Rockstar Games currently lists PlayStation 5 and Xbox Series X|S
                as the supported platforms for GTA VI. A PC version has not
                been officially announced.
              </p>
            </div>

            <div className="game-platforms-official">
              <h2>Official Platform Information</h2>
              <p>
                For the latest confirmed information, visit the official
                Grand Theft Auto VI website.
              </p>
              <a
                href="https://www.rockstargames.com/VI"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Rockstar Games →
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}