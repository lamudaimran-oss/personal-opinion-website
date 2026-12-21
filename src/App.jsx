
import React from "react";
import { ArrowUpRight, Menu, Search } from "lucide-react";

function App() {
  return (
    <main className="website">
      <header className="header">
        <div className="brand">PERSONAL JOURNAL</div>

        <nav className="navigation">
          <a href="#home">Beranda</a>
          <a href="#articles">Tulisan</a>
          <a href="#about">Tentang</a>
        </nav>

        <button className="search-button" aria-label="Cari tulisan">
          <Search size={19} />
        </button>
      </header>

      <section className="hero" id="home">
        <p className="eyebrow">CATATAN • PEMIKIRAN • OPINI</p>

        <h1>
          Merawat pikiran,
          <br />
          melalui tulisan.
        </h1>

        <p className="hero-description">
          Sebuah ruang untuk menuangkan gagasan,
          membaca realitas, dan menyampaikan pandangan
          terhadap berbagai persoalan.
        </p>

        <a href="#articles" className="read-link">
          Jelajahi tulisan <ArrowUpRight size={17} />
        </a>
      </section>

      <section className="articles" id="articles">
        <div className="section-heading">
          <div>
            <p className="eyebrow">ARSIP PEMIKIRAN</p>
            <h2>Tulisan terbaru</h2>
          </div>
          <span>01 — 2026</span>
        </div>

        <div className="empty-articles">
          <p>Belum ada tulisan yang diterbitkan.</p>
        </div>
      </section>

      <footer id="about">
        <p>Ruang untuk berpikir dan menulis.</p>
        <span>© 2026 — Personal Journal</span>
      </footer>
    </main>
  );
}

export default App;
