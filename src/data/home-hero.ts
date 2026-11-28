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
    image: "/images/robotics-hero.webp",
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
    image: "/images/industrial-iot-hero.webp",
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
    image: "/images/ai-vision-hero.webp",
    imageAlt: "Operations screens displaying visual data and image-analysis information",
  },
  {
    id: "smart-agriculture",
    eyebrow: "SMART AGRICULTURE",
    headline: [
      { text: "Monitor more" },
      { text: " of every field in real time.", highlighted: true },
    ],
    description:
      "Bring soil sensors, environmental data and crop-health insights into one connected agriculture workflow.",
    action: "Explore smart agriculture",
    href: "/smart-agriculture",
    image: "/images/smart-agriculture-hero.webp",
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
    image: "/images/engineering-services-hero.webp",
    imageAlt: "Engineering team collaborating on a technical project",
  },
];
