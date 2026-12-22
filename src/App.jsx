
import { useEffect, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { supabase } from "./lib/supabase";
import { getPublishedArticles } from "./lib/articles";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import ResetPassword from "./components/ResetPassword";

function App() {
  const [user, setUser] = useState(null);
  const [adminMode, setAdminMode] = useState(
    window.location.pathname === "/admin"
  );
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [resetMode, setResetMode] = useState(false);
  
  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      setError("Koneksi database belum dikonfigurasi.");
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user || null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
  (event, session) => {
    setUser(session?.user || null);

    if (event === "PASSWORD_RECOVERY") {
      setResetMode(true);
    }
  }
);

    if (event === "PASSWORD_RECOVERY") {
      setResetMode(true);
    }
  }
);

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (resetMode) {
  return <ResetPassword />;
}
    if (adminMode) {
      setLoading(false);
      return;
    }

    async function loadArticles() {
      try {
        const data = await getPublishedArticles();
        setArticles(data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadArticles();
  }, [adminMode]);
if (resetMode) {
  return <ResetPassword />;
}
  if (adminMode) {
    return user ? (
      <Dashboard user={user} onLogout={() => setUser(null)} />
    ) : (
      <Login onLogin={setUser} />
    );
  }

  return (
    <main className="website">
      <header className="header">
        <a href="/" className="brand">PERSONAL JOURNAL</a>

        <nav className="navigation">
          <a href="/">Beranda</a>
          <a href="#articles">Tulisan</a>
          <a href="#about">Tentang</a>
        </nav>

        <a href="/admin" className="search-button" aria-label="Admin">
          <Search size={19} />
        </a>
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
          <span>JURNAL OPINI</span>
        </div>

        {loading ? (
          <div className="empty-articles">Memuat tulisan...</div>
        ) : error ? (
          <div className="empty-articles">{error}</div>
        ) : articles.length === 0 ? (
          <div className="empty-articles">
            Belum ada tulisan yang diterbitkan.
          </div>
        ) : (
          <div className="public-article-list">
            {articles.map((article) => (
              <article className="public-article" key={article.id}>
                <p className="eyebrow">
                  {article.categories?.name || "OPINI"}
                </p>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <span>
                  {article.author_name || "Penulis"} ·{" "}
                  {article.published_at
                    ? new Date(article.published_at).toLocaleDateString("id-ID")
                    : ""}
                </span>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer id="about">
        <p>Ruang untuk berpikir dan menulis.</p>
        <span>© 2026 — Personal Journal</span>
      </footer>
    </main>
  );
}

export default App;
