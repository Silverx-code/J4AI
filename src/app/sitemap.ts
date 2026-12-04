import type { MetadataRoute } from "next";
import { getEditions, getPublishedPosts } from "@/lib/queries";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const dynamic = "force-dynamic";

const publicRoutes = [
  "",
  "/about",
  "/contact",
  "/donate",
  "/get-involved",
  "/impact",
  "/news",
  "/shop",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let editions: Awaited<ReturnType<typeof getEditions>> = [];
  let posts: Awaited<ReturnType<typeof getPublishedPosts>> = [];

  try {
    [editions, posts] = await Promise.all([
      getEditions(),
      getPublishedPosts(1000),
    ]);
  } catch {
    // Keep the sitemap useful during deploys or database outages.
  }

  return [
    ...publicRoutes.map((route) => ({
      url: `${SITE_URL}${route}`,
      changeFrequency: route === "/news" ? "daily" as const : "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...editions.map((edition) => ({
      url: `${SITE_URL}/editions/${edition.slug}`,
      lastModified: edition.createdAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/news/${post.slug}`,
      lastModified: post.publishedAt ?? post.createdAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
