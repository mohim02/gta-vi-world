import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

export default function GameStoryPage() {
  return (
    <div className="min-h-screen ambient-background">
      <MainHeader />

      <div className="breadcrumb">
        <a href="/">Home</a>
        <span> / </span>
        <a href="/game">Game Overview</a>
        <span> / Game Story</span>
      </div>

      <main className="game-story-page">
        <section className="game-story-hero">
          <span className="welcome-eyebrow">THE STORY OF GTA VI</span>

          <h1>
            TWO LIVES.
            <span> ONE STORY.</span>
          </h1>

          <p>
            Discover the story of Jason Duval and Lucia Caminos
            in the world of Grand Theft Auto VI.
          </p>

          <a href="#story-introduction" className="game-story-button">
            EXPLORE THE STORY ↓
          </a>
        </section>

        <section
          className="game-story-introduction"
          id="story-introduction"
        >
          <div className="game-story-heading">
            <span className="welcome-eyebrow">STORY INTRODUCTION</span>
            <h2>A WORLD OF <span>OPPORTUNITY</span></h2>
          </div>

          <div className="game-story-description">
            <p>
              Jason and Lucia have always known that life is
              not always in their favor.
            </p>

            <p>
              When an easy score goes wrong, they find themselves
              caught in the middle of a criminal conspiracy
              stretching across the state of Leonida.
            </p>

            <p>
              With difficult challenges ahead, they must rely
              on each other more than ever.
            </p>
          </div>
        </section>

        <section className="game-story-main-characters">
          <div className="game-story-heading">
            <span className="welcome-eyebrow">THE MAIN CHARACTERS</span>
            <h2>MEET <span>JASON & LUCIA</span></h2>
          </div>

          <div className="game-story-character-grid">
            <article className="game-story-character-card">
              <span className="story-character-number">01</span>
              <h3>JASON DUVAL</h3>
              <p>
                Jason grew up around people who lived outside
                the rules. After serving in the Army, he found
                himself in the Leonida Keys.
              </p>
              <a href="/characters">VIEW CHARACTER →</a>
            </article>

            <article className="game-story-character-card">
              <span className="story-character-number">02</span>
              <h3>LUCIA CAMINOS</h3>
              <p>
                Lucia has faced many challenges in life.
                Determined to change her future, she is ready
                to take control of her own decisions.
              </p>
              <a href="/characters">VIEW CHARACTER →</a>
            </article>
          </div>
        </section>

        <section className="game-story-world">
          <span className="welcome-eyebrow">THE WORLD OF THE STORY</span>
          <h2>WELCOME TO <span>LEONIDA</span></h2>
          <p>
            From Vice City to the wider state of Leonida,
            the story unfolds in a diverse world filled with
            opportunities, challenges and unexpected connections.
          </p>
          <a href="/game">EXPLORE GAME OVERVIEW →</a>
        </section>

        <p className="game-story-disclaimer">
          This page provides a spoiler-free introduction.
          Story details may be updated as the information center grows.
        </p>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}