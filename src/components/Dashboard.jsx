
import { useEffect, useState } from "react";
import {
  getAdminArticles,
  getCategories,
  saveArticle,
  deleteArticle,
  adminLogout,
} from "../lib/admin";

const emptyArticle = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  author_name: "",
  category_id: "",
  status: "draft",
  featured: false,
  editorial_pick: false,
  cover_image: "",
};

function makeSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function Dashboard({ user, onLogout }) {
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyArticle);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function loadData() {
    setLoading(true);

    try {
      const [articleData, categoryData] = await Promise.all([
        getAdminArticles(),
        getCategories(),
      ]);

      setArticles(articleData || []);
      setCategories(categoryData || []);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function updateField(name, value) {
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function editArticle(article) {
    setEditingId(article.id);
    setForm({
      ...emptyArticle,
      ...article,
      category_id: article.category_id || "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyArticle);
  }

  async function handleSave(event) {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      
if (form.editorial_pick) {
  const editorialCount = articles.filter(
    (article) =>
      article.editorial_pick &&
      article.id !== editingId
  ).length;

  if (editorialCount >= 3) {
    setMessage(
      "Maksimal hanya tiga artikel yang dapat dijadikan Pilihan Editorial."
    );
    setSaving(false);
    return;
  }
}

      const payload = {
        ...form,
        slug: makeSlug(form.slug || form.title),
        category_id: form.category_id
          ? Number(form.category_id)
          : null,
      };

      await saveArticle(payload);
      setMessage("Tulisan berhasil disimpan.");
      resetForm();
      await loadData();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Apakah kamu yakin ingin menghapus tulisan ini?"
    );

    if (!confirmed) return;

    try {
      await deleteArticle(id);
      setMessage("Tulisan berhasil dihapus.");
      await loadData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleLogout() {
    await adminLogout();
    onLogout();
  }

  return (
    <main className="admin-page">
      <header className="admin-header">
        <div>
          <p className="eyebrow">PRIVATE WORKSPACE</p>
          <h1>Ruang pengelolaan</h1>
          <p className="admin-email">{user?.email}</p>
        </div>

        <button className="logout-button" onClick={handleLogout}>
          Keluar
        </button>
      </header>

      {message && <p className="admin-message">{message}</p>}

      <section className="editor-section">
        <div className="admin-section-heading">
          <div>
            <p className="eyebrow">
              {editingId ? "EDIT TULISAN" : "EDITORIAL"}
            </p>
            <h2>{editingId ? "Perbarui tulisan" : "Tulis sesuatu."}</h2>
          </div>
        </div>

        <form className="article-form" onSubmit={handleSave}>
          <label>Judul tulisan</label>
          <input
            value={form.title}
            onChange={(e) => updateField("title", e.target.value)}
            placeholder="Masukkan judul tulisan"
            required
          />

          <label>Slug / alamat artikel (opsional)</label>
          <input
            value={form.slug}
            onChange={(e) => updateField("slug", e.target.value)}
            placeholder="contoh: membaca-realitas-hukum"
          />

          <label>Ringkasan tulisan</label>
          <textarea
            value={form.excerpt}
            onChange={(e) => updateField("excerpt", e.target.value)}
            placeholder="Tuliskan pengantar singkat..."
            rows={3}
          />

          <label>Isi tulisan</label>
          <textarea
            className="content-editor"
            value={form.content}
            onChange={(e) => updateField("content", e.target.value)}
            placeholder="Mulai menulis gagasanmu di sini..."
            rows={14}
            required
          />

          <label>Nama penulis</label>
          <input
            value={form.author_name}
            onChange={(e) => updateField("author_name", e.target.value)}
            placeholder="Nama pena (dapat diisi nanti)"
          />

          <label>Kategori</label>
          <select
            value={form.category_id}
            onChange={(e) => updateField("category_id", e.target.value)}
          >
            <option value="">Tanpa kategori</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          <label>URL gambar sampul (opsional)</label>
          <input
            value={form.cover_image || ""}
            onChange={(e) => updateField("cover_image", e.target.value)}
            placeholder="https://..."
          />

          <label>Status tulisan</label>
          <select
            value={form.status}
            onChange={(e) => updateField("status", e.target.value)}
          >
            <option value="draft">Simpan sebagai draf</option>
            <option value="published">Terbitkan tulisan</option>
          </select>

          <label className="featured-option">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => updateField("featured", e.target.checked)}
            />
            Jadikan tulisan unggulan
          </label>
          <label className="featured-option">
  <input
    type="checkbox"
    checked={form.editorial_pick}
    onChange={(e) =>
      updateField("editorial_pick", e.target.checked)
    }
  />
  Jadikan Pilihan Editorial
</label>

          <div className="form-actions">
            <button type="submit" disabled={saving}>
              {saving ? "Menyimpan..." : editingId ? "Perbarui tulisan" : "Simpan tulisan"}
            </button>

            {editingId && (
              <button type="button" className="cancel-button" onClick={resetForm}>
                Batal mengedit
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="article-list-section">
        <div className="admin-section-heading">
          <div>
            <p className="eyebrow">ARSIP PRIBADI</p>
            <h2>Daftar tulisan</h2>
          </div>
          <span>{articles.length} tulisan</span>
        </div>

        {loading ? (
          <p>Memuat tulisan...</p>
        ) : articles.length === 0 ? (
          <p className="empty-admin">Belum ada tulisan. Mulai dengan membuat tulisan pertamamu.</p>
        ) : (
          <div className="admin-article-list">
            {articles.map((article) => (
              <article className="admin-article" key={article.id}>
                <div>
                  <h3>{article.title}</h3>
                  <p>
                    {article.status === "published" ? "Terbit" : "Draf"}
                    {" · "}
                    {new Date(article.created_at).toLocaleDateString("id-ID")}
                  </p>
                </div>

                <div className="article-actions">
                  <button onClick={() => editArticle(article)}>
                    Edit
                  </button>
                  <button
                    className="delete-button"
                    onClick={() => handleDelete(article.id)}
                  >
                    Hapus
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
