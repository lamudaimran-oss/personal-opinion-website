
import { useState } from "react";
import { supabase } from "../lib/supabase";

function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleReset(e) {
    e.preventDefault();
    setMessage("");

    if (password.length < 8) {
      setMessage("Kata sandi minimal 8 karakter.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Konfirmasi kata sandi tidak cocok.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.updateUser({
      password,
    });

    setLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Kata sandi berhasil diperbarui. Silakan login kembali.");
    setTimeout(() => {
      window.location.href = "/admin";
    }, 2000);
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={handleReset}>
        <p className="eyebrow">ADMINISTRATOR</p>
        <h1>Atur Kata Sandi Baru</h1>
        <p>Masukkan kata sandi baru untuk akun admin.</p>

        <label>Kata sandi baru</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <label>Ulangi kata sandi baru</label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        {message && <p>{message}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Menyimpan..." : "Simpan Kata Sandi Baru"}
        </button>
      </form>
    </main>
  );
}

export default ResetPassword;
