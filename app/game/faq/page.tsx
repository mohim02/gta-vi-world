import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

const faqs = [
  {
    category: "GENERAL",
    question: "What is Grand Theft Auto VI?",
    answer:
      "Grand Theft Auto VI is an open-world action-adventure game developed by Rockstar Games.",
  },
  {
    category: "STORY",
    question: "Where does GTA VI take place?",
    answer:
      "The game takes place in the fictional state of Leonida, including the iconic Vice City.",
  },
  {
    category: "CHARACTERS",
    question: "Who are the main characters?",
    answer:
      "The two main protagonists are Jason Duval and Lucia Caminos.",
  },
  {
    category: "GAMEPLAY",
    question: "Is GTA VI a single-player game?",
    answer:
      "Rockstar has described GTA VI as a single-player experience.",
  },
  {
    category: "PLATFORMS",
    question: "Which platforms support GTA VI?",
    answer:
      "GTA VI is available worldwide on PlayStation 5 and Xbox Series X|S.",
  },
  {
    category: "RELEASE",
    question: "When was GTA VI released?",
    answer:
      "Grand Theft Auto VI launched worldwide on November 19, 2026.",
  },
  {
    category: "PC",
    question: "Is GTA VI available on PC?",
    answer:
      "Rockstar Games has not officially announced a PC version of GTA VI.",
  },
  {
    category: "DEVELOPMENT",
    question: "Who developed GTA VI?",
    answer:
      "Grand Theft Auto VI was developed by Rockstar Games.",
  },
  {
    category: "OFFICIAL INFORMATION",
    question: "Where can I find official GTA VI news?",
    answer:
      "Visit the official Rockstar Games website for confirmed announcements, trailers, screenshots and updates.",
  },
];

export default function GameFAQPage() {
  return (
    <div className="min-h-screen">
      <MainHeader />

      <main className="game-faq-page">
        <div className="game-faq-container">
          <nav className="game-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/game">Game Overview</a>
            <span>/</span>
            <span>FAQ</span>
          </nav>

          <section className="game-faq-hero">
            <span className="game-section-label">
              GTA VI KNOWLEDGE CENTER
            </span>
            <h1>GOT QUESTIONS?</h1>
            <p>
              Find answers to frequently asked questions about
              Grand Theft Auto VI, its world, characters,
              platforms and official release.
            </p>
            <div className="game-faq-count">
              {faqs.length} QUESTIONS · OFFICIAL INFORMATION
            </div>
          </section>

          <section className="game-faq-list-section">
            <div className="game-faq-heading">
              <span className="game-section-label">HELP CENTER</span>
              <h2>FREQUENTLY ASKED QUESTIONS</h2>
              <p>
                Clear answers based on publicly confirmed information.
              </p>
            </div>

            <div className="game-faq-list">
              {faqs.map((faq, index) => (
                <article className="game-faq-card" key={index}>
                  <span className="game-section-label">
                    {faq.category}
                  </span>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="game-faq-official">
            <h2>NEED MORE INFORMATION?</h2>
            <p>
              For the latest confirmed details, visit Rockstar Games
              directly. We keep this independent fan resource
              separate from official Rockstar announcements.
            </p>
            <a
              href="https://www.rockstargames.com/VI"
              target="_blank"
              rel="noopener noreferrer"
            >
              VISIT ROCKSTAR GAMES →
            </a>
          </section>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}