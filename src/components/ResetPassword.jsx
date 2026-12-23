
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

    if (!supabase) {
      setMessage("Koneksi Supabase tidak tersedia.");
      return;
    }

    setLoading(true);

    try {
      let { data: sessionData } = await supabase.auth.getSession();

      if (!sessionData.session) {
        const hashParams = new URLSearchParams(
          window.location.hash.substring(1)
        );

        const accessToken = hashParams.get("access_token");
        const refreshToken = hashParams.get("refresh_token");

        if (accessToken && refreshToken) {
          const { data, error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });

          if (error) throw error;

          sessionData = data;
        }
      }

      if (!sessionData.session) {
        throw new Error(
          "Sesi pemulihan tidak ditemukan. Silakan minta tautan reset password baru."
        );
      }

      const { error } = await supabase.auth.updateUser({
        password,
      });

      if (error) throw error;

      setMessage("Kata sandi berhasil diperbarui.");

      await supabase.auth.signOut();

      setTimeout(() => {
        window.location.href = "/admin";
      }, 2000);

    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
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
          {loading ? "Memproses..." : "Simpan Kata Sandi Baru"}
        </button>
      </form>
    </main>
  );
}

export default ResetPassword;


   

  
