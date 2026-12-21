
import { useState } from "react";
import { adminLogin } from "../lib/admin";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await adminLogin(email, password);
      onLogin(data.user);
    } catch (err) {
      setError("Email atau kata sandi tidak sesuai.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <p className="eyebrow">ADMINISTRATION</p>
        <h1>Selamat datang.</h1>
        <p className="login-description">
          Masuk untuk mengelola dan menerbitkan tulisan.
        </p>

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Masukkan email admin"
          required
        />

        <label htmlFor="password">Kata sandi</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Masukkan kata sandi"
          required
        />

        {error && <p className="login-error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Memproses..." : "Masuk"}
        </button>

        <a href="/" className="back-link">
          Kembali ke halaman utama
        </a>
      </form>
    </main>
  );
}
