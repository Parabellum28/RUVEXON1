import type { MetadataRoute } from "next";
import { platforms, products, solutions } from "@/data/catalog";
import { aiIndustryPages } from "@/data/ai-industry";
import { droneCategories, droneProducts } from "@/data/drones";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com";

  const pages = [
    "/", "/about", "/solutions", "/platforms", "/engineering-services",
    "/products", "/industries", "/case-studies", "/insights", "/contact", "/careers", "/ai-industry-4-0", "/smart-agriculture", "/iot-products",
    ...solutions
      .filter((solution) => solution.slug !== "smart-agriculture")
      .map((solution) => `/solutions/${solution.slug}`),
    ...aiIndustryPages.filter((page) => page.href.startsWith("/ai-industry-4-0/")).map((page) => page.href),
    ...platforms.map((platform) => `/platforms/${platform.slug}`),
    ...droneCategories.map((category) => `/products/${category.slug}`),
    ...droneProducts.map((product) => `/products/${product.slug}`),
    ...products.map((product) => `/products/${product.slug}`),
  ];

  const uniquePaths = [...new Set(pages)];

  return uniquePaths.map((path) => ({ url: new URL(path, origin).toString(), changeFrequency: "monthly", priority: path === "/" ? 1 : 0.7 }));
}
