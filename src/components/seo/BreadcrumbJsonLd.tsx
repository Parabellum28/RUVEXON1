export type BreadcrumbItem = {
  name: string;
  href?: string;
};

export default function BreadcrumbJsonLd({
  name,
  href,
  breadcrumbs,
}: {
  name: string;
  href: string;
  breadcrumbs: BreadcrumbItem[];
}) {
  const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com";
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: new URL("/", origin).toString() },
      ...breadcrumbs.map((item, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: item.name,
        item: new URL(item.href ?? href, origin).toString(),
      })),
      {
        "@type": "ListItem",
        position: breadcrumbs.length + 2,
        name,
        item: new URL(href, origin).toString(),
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
