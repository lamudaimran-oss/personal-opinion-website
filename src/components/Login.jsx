
import { useState } from "react";
import { adminLogin } from "../lib/admin";
import { supabase } from "../lib/supabase";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [forgotMode, setForgotMode] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const data = await adminLogin(email, password);
      onLogin(data.user);
    } catch (err) {
      setError("Email atau kata sandi tidak sesuai.");
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      if (!supabase) {
        throw new Error("Koneksi Supabase belum tersedia.");
      }

      const { error } = await supabase.auth.resetPasswordForEmail(
        email,
        {
          redirectTo: `${window.location.origin}/reset-password`,
        }
      );

      if (error) throw error;

      setMessage(
        "Jika email terdaftar, tautan pemulihan akan dikirim. Silakan periksa kotak masuk email."
      );
    } catch (err) {
      setError(err.message || "Gagal mengirim tautan pemulihan.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <form
        className="login-card"
        onSubmit={forgotMode ? handleForgotPassword : handleSubmit}
      >
        <p className="eyebrow">ADMINISTRATION</p>

        <h1>
          {forgotMode ? "Atur ulang kata sandi." : "Selamat datang."}
        </h1>

        <p className="login-description">
          {forgotMode
            ? "Masukkan email admin untuk menerima tautan pemulihan kata sandi."
            : "Masuk untuk mengelola dan menerbitkan tulisan."}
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

        {!forgotMode && (
          <>
            <label htmlFor="password">Kata sandi</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi"
              required
            />
          </>
        )}

        {error && <p className="login-error">{error}</p>}
        {message && <p>{message}</p>}

        <button type="submit" disabled={loading}>
          {loading
            ? "Memproses..."
            : forgotMode
              ? "Kirim Tautan Pemulihan"
              : "Masuk"}
        </button>

        <button
          type="button"
          onClick={() => {
            setForgotMode(!forgotMode);
            setError("");
            setMessage("");
          }}
        >
          {forgotMode ? "Kembali ke Login" : "Lupa Kata Sandi?"}
        </button>

        <a href="/" className="back-link">
          Kembali ke halaman utama
        </a>
      </form>
    </main>
  );
}


