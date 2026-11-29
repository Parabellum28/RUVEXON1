import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";

export function droneAssetExists(src: string) {
  return existsSync(path.join(process.cwd(), "public", src));
}

export default function DroneProductImage({
  src,
  alt,
  sizes = "(max-width: 850px) 100vw, 33vw",
  className = "drone-product-image",
}: {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
}) {
  if (!droneAssetExists(src)) {
    return <div className={`${className}-slot`} aria-hidden="true" />;
  }
  return <Image src={src} alt={alt} fill sizes={sizes} className={className} />;
}
