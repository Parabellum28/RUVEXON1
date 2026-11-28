"use client";

import { useState } from "react";
import { products } from "@/data/catalog";
import { ProductCard } from "@/components/sections/Sections";

const categories = ["All", ...Array.from(new Set(products.map((product) => product.category)))];

export default function ProductCatalog() {
  const [selected, setSelected] = useState("All");
  const visible = selected === "All" ? products : products.filter((product) => product.category === selected);

  return <><div className="product-tabs" role="group" aria-label="Filter product concepts">{categories.map((category) => <button key={category} className={selected === category ? "product-tab active" : "product-tab"} aria-pressed={selected === category} onClick={() => setSelected(category)}>{category === "All" ? "All concepts" : category}</button>)}</div><div className="product-grid product-grid-full">{visible.map((product, index) => <ProductCard key={product.slug} product={product} index={index} href={`/products/${product.slug}`} actionLabel={product.placeholder ? "View placeholder details" : "View product"} />)}</div><p className="product-result-count" aria-live="polite">Showing {visible.length} {visible.length === 1 ? "concept" : "concepts"}</p></>;
}
