
import { supabase } from "./supabase";

export async function getPublishedArticles() {
  if (!supabase) {
    throw new Error("Koneksi database belum dikonfigurasi.");
  }

  const { data, error } = await supabase
    .from("articles")
    .select(`
      id,
      title,
      slug,
      excerpt,
      content,
      author_name,
      published_at,
      cover_image,
      categories (
        name,
        slug
      )
    `)
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error) throw error;

  return data;
}

export async function getArticleBySlug(slug) {
  if (!supabase) {
    throw new Error("Koneksi database belum dikonfigurasi.");
  }

  const { data, error } = await supabase
    .from("articles")
    .select(`
      *,
      categories (
        name,
        slug
      )
    `)
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error) throw error;

  return data;
}
