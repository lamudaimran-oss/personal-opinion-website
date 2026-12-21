
import { supabase } from "./supabase";

export async function adminLogin(email, password) {
  if (!supabase) {
    throw new Error("Koneksi Supabase belum dikonfigurasi.");
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;

  return data;
}

export async function adminLogout() {
  if (!supabase) return;

  const { error } = await supabase.auth.signOut();

  if (error) throw error;
}

export async function getAdminArticles() {
  if (!supabase) throw new Error("Database belum terhubung.");

  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}

export async function saveArticle(article) {
  if (!supabase) throw new Error("Database belum terhubung.");

  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) {
    throw new Error("Silakan login terlebih dahulu.");
  }

  const articleData = {
    ...article,
    published_at:
      article.status === "published"
        ? article.published_at || new Date().toISOString()
        : null,
  };

  const { data, error } = article.id
    ? await supabase
        .from("articles")
        .update(articleData)
        .eq("id", article.id)
        .select()
        .single()
    : await supabase
        .from("articles")
        .insert(articleData)
        .select()
        .single();

  if (error) throw error;

  return data;
}

export async function deleteArticle(id) {
  if (!supabase) throw new Error("Database belum terhubung.");

  const { error } = await supabase
    .from("articles")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

export async function getCategories() {
  if (!supabase) throw new Error("Database belum terhubung.");

  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("name");

  if (error) throw error;

  return data;
}
