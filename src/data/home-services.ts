import { platforms, solutions } from "@/data/catalog";

const serviceEntries = [
  {
    solutionSlug: "industry-4-0",
    title: "Industry 4.0 & Smart Factory",
    image: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Modern industrial factory floor",
  },
  {
    solutionSlug: "industrial-iot",
    title: "Industrial IoT & Edge Computing",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Close-up of an electronic circuit board",
  },
  {
    solutionSlug: "ai-computer-vision",
    title: "AI & Computer Vision",
    image: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Digital monitoring displays in a control room",
  },
  {
    solutionSlug: "smart-agriculture",
    title: "Smart Agriculture",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Green agricultural fields viewed across the landscape",
  },
  {
    solutionSlug: "ai-automation",
    title: "AI/ML Automation",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Code displayed on a computer screen",
  },
  {
    solutionSlug: "enterprise-pharma-it",
    title: "Enterprise & Pharma IT",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Researcher working in a laboratory",
  },
  {
    solutionSlug: "water-management",
    title: "Water Management",
    image: "https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Water flowing through a natural landscape",
  },
].map((entry) => {
  const solution = solutions.find(({ slug }) => slug === entry.solutionSlug);
  if (!solution) {
    throw new Error(`Homepage service is missing a solution: ${entry.solutionSlug}`);
  }

  return {
    ...entry,
    description: solution.description,
    href: solution.slug === "smart-agriculture" ? "/smart-agriculture" : `/solutions/${solution.slug}`,
  };
});

const roboticsPlatform = platforms.find(({ slug }) => slug === "simlabs");
if (!roboticsPlatform) {
  throw new Error("Homepage robotics service is missing the SIMLABS platform");
}

export const homeServices = [
  ...serviceEntries,
  {
    title: "Robotics & Digital Twins",
    description: roboticsPlatform.description,
    href: `/platforms/${roboticsPlatform.slug}`,
    image: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Industrial robotics equipment in a production environment",
  },
];
