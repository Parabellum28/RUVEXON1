"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { products } from "@/data/catalog";
import { ProductCard } from "@/components/sections/Sections";

const categories = ["All", ...Array.from(new Set(products.map((product) => product.category)))];

export default function ProductCatalog() {
  const [selected, setSelected] = useState("All");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const visible = products.filter((product) => {
    const matchesCategory = selected === "All" || product.category === selected;
    const matchesQuery = !normalizedQuery || [product.name, product.description, product.category]
      .some((field) => field.toLowerCase().includes(normalizedQuery));
    return matchesCategory && matchesQuery;
  });

  return <>
    <div className="product-search">
      <Search size={16} aria-hidden="true" />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search products, technologies or categories..."
        aria-label="Search products, technologies or categories"
      />
      {query && (
        <button type="button" className="product-search-clear" onClick={() => setQuery("")} aria-label="Clear search">
          <X size={14} aria-hidden="true" />
        </button>
      )}
    </div>
    <div className="product-tabs" role="group" aria-label="Filter product concepts">{categories.map((category) => <button key={category} className={selected === category ? "product-tab active" : "product-tab"} aria-pressed={selected === category} onClick={() => setSelected(category)}>{category === "All" ? "All concepts" : category}</button>)}</div>
    {visible.length > 0 ? (
      <div className="product-grid product-grid-full">{visible.map((product, index) => <ProductCard key={product.slug} product={product} index={index} href={`/products/${product.slug}`} actionLabel={product.placeholder ? "View placeholder details" : "View product"} />)}</div>
    ) : (
      <p className="product-empty">No matching products found</p>
    )}
    <p className="product-result-count" aria-live="polite">Showing {visible.length} {visible.length === 1 ? "concept" : "concepts"}</p>
  </>;
}
