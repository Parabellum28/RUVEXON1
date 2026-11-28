"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductCardImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <span className="product-image-placeholder" aria-hidden="true" />;
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 560px) 100vw, (max-width: 850px) 50vw, 33vw"
      className="product-card-image"
      onError={() => setFailed(true)}
    />
  );
}
