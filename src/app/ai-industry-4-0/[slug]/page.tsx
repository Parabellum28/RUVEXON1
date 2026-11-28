import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AiIndustryDetail } from "@/components/sections/AiIndustry";
import { aiIndustryPages, getAiIndustryPage } from "@/data/ai-industry";

type SlugParams = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return aiIndustryPages
    .filter((page) => page.href.startsWith("/ai-industry-4-0/"))
    .map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: SlugParams): Promise<Metadata> {
  const { slug } = await params;
  const page = getAiIndustryPage(slug);
  if (!page || !page.href.startsWith("/ai-industry-4-0/")) {
    return { title: "AI & Industry 4.0 page not found" };
  }

  const canonical = new URL(page.href, process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com").toString();
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical },
    openGraph: {
      title: `${page.metaTitle} | RUVEXON`,
      description: page.metaDescription,
      url: canonical,
      siteName: "RUVEXON",
      type: "website",
      images: [{ url: page.heroImage, alt: page.heroAlt }],
    },
  };
}

export default async function AiIndustryDetailPage({ params }: SlugParams) {
  const { slug } = await params;
  const page = getAiIndustryPage(slug);
  if (!page || !page.href.startsWith("/ai-industry-4-0/")) notFound();

  return <AiIndustryDetail page={page} />;
}
