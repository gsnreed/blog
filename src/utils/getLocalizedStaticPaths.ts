import type { PaginateFunction } from "astro";
import { getCollection } from "astro:content";
import { getLocalizedPosts } from "./getLocalizedPosts";
import { getPostSlug } from "./getPostPaths";
import { getSortedPosts } from "./getSortedPosts";
import { getUniqueTags } from "./getUniqueTags";
import { slugifyAll } from "./slugify";
import config from "@/config";

/*
 * `getStaticPaths` bodies shared by the default-language pages and their
 * `src/pages/<locale>/` copies, which only differ in the locale passed here.
 */

export async function getPostDetailPaths(locale: string) {
  const posts = await getCollection("posts");
  const sortedPosts = getSortedPosts(getLocalizedPosts(posts, locale));

  return sortedPosts.map((post, index) => ({
    params: { slug: getPostSlug(post.id, post.filePath) },
    props: {
      post,
      // sortedPosts is newest-first, so "older" (prev) is a higher index
      // and "newer" (next) is a lower index.
      prevPost:
        index < sortedPosts.length - 1
          ? {
              id: sortedPosts[index + 1].id,
              title: sortedPosts[index + 1].data.title,
              filePath: sortedPosts[index + 1].filePath,
            }
          : null,
      nextPost:
        index > 0
          ? {
              id: sortedPosts[index - 1].id,
              title: sortedPosts[index - 1].data.title,
              filePath: sortedPosts[index - 1].filePath,
            }
          : null,
    },
  }));
}

export async function getPostListPaths(
  paginate: PaginateFunction,
  locale: string
) {
  const posts = await getCollection("posts", ({ data }) => !data.draft);
  return paginate(getSortedPosts(getLocalizedPosts(posts, locale)), {
    pageSize: config.posts.perPage,
  });
}

export async function getTagPaths(paginate: PaginateFunction, locale: string) {
  const posts = getLocalizedPosts(
    await getCollection("posts", ({ data }) => !data.draft),
    locale
  );
  const tags = getUniqueTags(posts);

  return tags.flatMap(({ tag, tagName }) => {
    const tagPosts = getSortedPosts(
      posts.filter(({ data }) => slugifyAll(data.tags).includes(tag))
    );

    return paginate(tagPosts, {
      params: { tag },
      props: { tagName },
      pageSize: config.posts.perPage,
    });
  });
}
