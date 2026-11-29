import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDroneCategory } from "@/data/drones";
import DroneCategoryPage from "@/components/sections/DroneCategoryPage";

const slug = "precision-agriculture-drones";
const category = getDroneCategory(slug);

export const metadata: Metadata = category
  ? {
      title: `${category.name} | RUVEXON Products`,
      description: category.description,
      alternates: {
        canonical: new URL(`/products/${category.slug}`, process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com").toString(),
      },
    }
  : { title: "Drone systems | RUVEXON" };

export default function Page() {
  if (!category) notFound();
  return <DroneCategoryPage category={category} />;
}
