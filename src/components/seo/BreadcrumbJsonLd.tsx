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
  href?: string;
  breadcrumbs: BreadcrumbItem[];
}) {
  const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com";
  const toUrl = (path?: string) => {
    if (!path) return null;
    try {
      return new URL(path, origin).toString();
    } catch {
      return null;
    }
  };

  const itemListElement = [
    { "@type": "ListItem", position: 1, name: "Home", item: toUrl("/") },
    ...breadcrumbs.map((item, index) => {
      const entry: Record<string, unknown> = {
        "@type": "ListItem",
        position: index + 2,
        name: item.name,
      };
      const itemUrl = toUrl(item.href ?? href);
      if (itemUrl) entry.item = itemUrl;
      return entry;
    }),
    (() => {
      const entry: Record<string, unknown> = {
        "@type": "ListItem",
        position: breadcrumbs.length + 2,
        name,
      };
      const itemUrl = toUrl(href);
      if (itemUrl) entry.item = itemUrl;
      return entry;
    })(),
  ];

  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
