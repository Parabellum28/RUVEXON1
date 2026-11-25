export type HomeHeroSlide = {
  id: string;
  eyebrow: string;
  headline: { text: string; highlighted?: boolean }[];
  description: string;
  action: string;
  href: string;
  image: string;
  imageAlt: string;
};

export const homeHeroSlides: HomeHeroSlide[] = [
  {
    id: "robotics",
    eyebrow: "SMART ROBOTICS & SIMULATION",
    headline: [
      { text: "Design, simulate," },
      { text: " then deploy", highlighted: true },
      { text: " with confidence." },
    ],
    description:
      "Explore robot models, virtual environments and repeatable scenarios before hardware meets the real world.",
    action: "Explore robotics platforms",
    href: "/platforms/simlabs",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Engineer working with robotics equipment in a modern lab",
  },
  {
    id: "industrial-iot",
    eyebrow: "INDUSTRIAL IOT & AUTOMATION",
    headline: [
      { text: "Bring every machine" },
      { text: " signal into", highlighted: true },
      { text: " focus." },
    ],
    description:
      "Connect equipment and sensors through practical edge, telemetry and automation systems shaped around your operations.",
    action: "Explore Industrial IoT",
    href: "/solutions/industrial-iot",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Close-up of an electronic circuit board and connected components",
  },
  {
    id: "computer-vision",
    eyebrow: "AI & COMPUTER VISION",
    headline: [
      { text: "Turn visual data", highlighted: true },
      { text: " into" },
      { text: " dependable decisions." },
    ],
    description:
      "Apply camera-based intelligence to inspection, counting and monitoring workflows with people in control.",
    action: "Explore AI & computer vision",
    href: "/solutions/ai-computer-vision",
    image:
      "https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Operations screens displaying visual data and image-analysis information",
  },
  {
    id: "smart-agriculture",
    eyebrow: "SMART AGRICULTURE",
    headline: [
      { text: "See more of" },
      { text: " every field.", highlighted: true },
    ],
    description:
      "Bring soil sensors, environmental data and crop-health insights into one connected agriculture workflow.",
    action: "Explore smart agriculture",
    href: "/solutions/smart-agriculture",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Wide green agricultural fields under an open sky",
  },
  {
    id: "engineering-services",
    eyebrow: "INTELLIGENT ENGINEERING SERVICES",
    headline: [
      { text: "Build the system" },
      { text: " behind", highlighted: true },
      { text: " the breakthrough." },
    ],
    description:
      "From simulation and robotics software to architecture and integration, create a practical path from idea to operation.",
    action: "Explore engineering services",
    href: "/engineering-services",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Engineering team collaborating on a technical project",
  },
];
