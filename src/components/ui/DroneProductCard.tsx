import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { DroneProduct } from "@/data/drones";
import DroneProductImage from "@/components/ui/DroneProductImage";
import CardPointerGlow from "@/components/ui/CardPointerGlow";

export default function DroneProductCard({ product }: { product: DroneProduct }) {
  return (
    <article className="drone-product-card rainbow-card">
      <CardPointerGlow />
      <Link href={`/products/${product.slug}`} className="drone-product-media" aria-label={`View ${product.name}`}>
        <DroneProductImage src={product.image} alt={product.imageAlt} />
        <span className="drone-product-tag">{product.tagline}</span>
      </Link>
      <div className="drone-product-body">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <ul className="drone-product-apps">
          {product.applications.map((app) => <li key={app}>{app}</li>)}
        </ul>
        <div className="drone-product-actions">
          <Link className="drone-product-view" href={`/products/${product.slug}`}>View Details <ArrowRight size={14} /></Link>
          <Link className="drone-product-enquire" href="/contact#enquiry-form">Enquire Now <ArrowUpRight size={14} /></Link>
        </div>
      </div>
    </article>
  );
}
