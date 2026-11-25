import type { MetadataRoute } from "next";
import { platforms, solutions } from "@/data/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.NEXT_PUBLIC_SITE_URL;
  if (!origin) return [];

  const pages = [
    "/", "/about", "/solutions", "/platforms", "/engineering-services",
    "/products", "/industries", "/case-studies", "/insights", "/contact",
    ...solutions.map((solution) => `/solutions/${solution.slug}`),
    ...platforms.map((platform) => `/platforms/${platform.slug}`),
  ];

  return pages.map((path) => ({ url: new URL(path, origin).toString(), changeFrequency: "monthly", priority: path === "/" ? 1 : 0.7 }));
}
