import type { CollectionEntry } from "astro:content";
import { DEFAULT_LOCALE } from "@/i18n/locales";
import { getPostSlug } from "./getPostPaths";

type Post = CollectionEntry<"posts">;

/**
 * Picks one version of each post for the given locale.
 *
 * Translations of a post share a slug (same file name and sub-folders, ignoring
 * `_`-prefixed folders such as `_de/`). For each slug this returns the version
 * written in `locale`, else the default-language version, else whatever exists.
 * So every post shows up in every language, and untranslated posts fall back
 * to their original language instead of disappearing.
 */
export function getLocalizedPosts(posts: Post[], locale: string): Post[] {
  const bySlug = new Map<string, Post>();

  for (const post of posts) {
    const slug = getPostSlug(post.id, post.filePath);
    const current = bySlug.get(slug);
    if (!current || rank(post, locale) < rank(current, locale)) {
      bySlug.set(slug, post);
    }
  }

  return [...bySlug.values()];
}

function rank(post: Post, locale: string) {
  if (post.data.lang === locale) return 0;
  if (post.data.lang === DEFAULT_LOCALE) return 1;
  return 2;
}
