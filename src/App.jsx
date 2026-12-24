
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
  const [resetMode, setResetMode] = useState(
    window.location.pathname === "/reset-password"
  );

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

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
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

      {/* MASTHEAD */}

      <header className="masthead">
        <a href="/" className="masthead-brand">
          NAMA WEBSITE
        </a>
      </header>

      {/* NAVIGATION */}

      <nav className="navigation-bar">
        <div className="navigation">
          <a href="/">Beranda</a>
          <a href="#opini">Opini</a>
          <a href="#cerpen">Cerpen</a>
          <a href="#resensi-buku">Resensi Buku</a>
        </div>

        <button
          className="search-button"
          aria-label="Cari tulisan"
          type="button"
        >
          <Search size={19} />
        </button>
      </nav>

      {/* HERO */}

      <section className="hero" id="home">
        <p className="eyebrow">SELAMAT DATANG</p>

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

        <a href="#opini" className="read-link">
          Jelajahi tulisan <ArrowUpRight size={17} />
        </a>
      </section>

      {/* LATEST ARTICLES */}

      <section className="articles" id="opini">
        <div className="section-heading">
          <div>
            <p className="eyebrow">ARSIP TULISAN</p>
            <h2>Tulisan terbaru</h2>
          </div>
        </div>

        {loading ? (
          <div className="empty-articles">
            Memuat tulisan...
          </div>
        ) : error ? (
          <div className="empty-articles">
            {error}
          </div>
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

      {/* OTHER CATEGORIES */}

      <section className="articles" id="cerpen">
        <div className="section-heading">
          <div>
            <p className="eyebrow">KARYA SASTRA</p>
            <h2>Cerpen</h2>
          </div>
        </div>

        <div className="empty-articles">
          Ruang untuk karya cerpen.
        </div>
      </section>

      <section className="articles" id="resensi-buku">
        <div className="section-heading">
          <div>
            <p className="eyebrow">LITERASI</p>
            <h2>Resensi Buku</h2>
          </div>
        </div>

        <div className="empty-articles">
          Ruang untuk ulasan dan resensi buku.
        </div>
      </section>

      {/* FOOTER */}

      <footer>
        <p>Ruang untuk berpikir dan menulis.</p>
        <span>© 2026</span>
      </footer>

    </main>
  );
}

export default App;

