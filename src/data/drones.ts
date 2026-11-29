export type DroneCategory = {
  slug: string;
  name: string;
  shortName: string;
  eyebrow: string;
  title: string;
  description: string;
  overview: string;
  capabilities: string[];
  applications: string[];
  image: string;
  imageAlt: string;
  droneGroup: "precision-agriculture" | "industrial";
};

export const droneCategories: DroneCategory[] = [
  {
    slug: "precision-agriculture-drones",
    name: "Precision Agriculture Drones",
    shortName: "Agriculture drones",
    eyebrow: "AERIAL AGRICULTURE",
    title: "Aerial systems for the modern field.",
    description:
      "Drone platforms conceptually suited to crop monitoring, field operations and precision spraying workflows in agriculture.",
    overview:
      "Precision agriculture drones extend RUVEXON's connected agriculture approach into the air. The category covers aerial sensing, field mapping and application workflows that can work alongside ground-based IoT systems. Final aircraft, payloads and operational limits will be confirmed with the RUVEXON drone portfolio.",
    capabilities: [
      "Precision spraying workflows",
      "Crop monitoring and field scouting",
      "Smart farming applications",
      "Agricultural field operations",
      "Aerial data collection",
      "Integration with farm IoT systems",
    ],
    applications: [
      "Crop monitoring",
      "Precision spraying",
      "Field scouting",
      "Agricultural operations",
      "Smart farming",
    ],
    image: "/images/precision-agriculture-drone.webp",
    imageAlt: "Precision agriculture drone in flight over crop fields",
    droneGroup: "precision-agriculture",
  },
  {
    slug: "industrial-drones",
    name: "Industrial Drones",
    shortName: "Industrial drones",
    eyebrow: "AERIAL INDUSTRIAL OPERATIONS",
    title: "Eyes in the sky for industrial sites.",
    description:
      "Drone platforms conceptually suited to infrastructure inspection, surveying, mapping and industrial asset monitoring.",
    overview:
      "Industrial drones extend RUVEXON's robotics and IoT engineering into aerial inspection workflows. The category covers platforms for surveying, mapping and monitoring assets in complex or hazardous environments. Final aircraft, sensors and certifications will be confirmed with the RUVEXON drone portfolio.",
    capabilities: [
      "Infrastructure inspection",
      "Surveying and mapping",
      "Industrial asset monitoring",
      "Aerial inspection operations",
      "Thermal and visual sensing workflows",
      "Integration with industrial IoT platforms",
    ],
    applications: [
      "Infrastructure inspection",
      "Surveying and mapping",
      "Industrial asset monitoring",
      "Aerial inspection operations",
      "Remote site assessment",
    ],
    image: "/images/industrial-drone.webp",
    imageAlt: "Industrial drone inspecting infrastructure and assets",
    droneGroup: "industrial",
  },
];

export function getDroneCategory(slug: string) {
  return droneCategories.find((category) => category.slug === slug);
}

export type DroneProduct = {
  slug: string;
  name: string;
  group: "precision-agriculture" | "industrial";
  tagline: string;
  description: string;
  applications: string[];
  features: string[];
  image: string;
  imageAlt: string;
};

const droneImage = (slug: string) => `/images/drones/${slug}.webp`;

export const droneProducts: DroneProduct[] = [
  {
    slug: "agri-kisan-drone",
    name: "Agri Kisan Drone",
    group: "precision-agriculture",
    tagline: "Precision spraying drone concept",
    description: "A placeholder entry for a precision spraying drone concept aimed at agricultural field operations. Platform details, spray systems and payloads are to be confirmed.",
    applications: ["Precision spraying", "Crop monitoring", "Field scouting"],
    features: ["Aerial application workflows", "Field operation support", "Agricultural IoT integration", "[Platform details to be confirmed]"],
    image: droneImage("agri-kisan-drone"),
    imageAlt: "Agri Kisan Drone precision spraying concept",
  },
  {
    slug: "agri-kisan-drone-v2",
    name: "Agri Kisan Drone V2",
    group: "precision-agriculture",
    tagline: "Next-generation precision spraying concept",
    description: "A placeholder entry for an updated precision spraying drone concept. Specifications and capabilities are to be confirmed with the RUVEXON drone portfolio.",
    applications: ["Precision spraying", "Crop monitoring", "Smart farming"],
    features: ["Aerial application workflows", "Field operation support", "Agricultural data collection", "[Platform details to be confirmed]"],
    image: droneImage("agri-kisan-drone-v2"),
    imageAlt: "Agri Kisan Drone V2 precision spraying concept",
  },
  {
    slug: "agri-kisan-drone-medium",
    name: "Agri Kisan Drone Medium",
    group: "precision-agriculture",
    tagline: "Medium-class precision spraying concept",
    description: "A placeholder entry for a medium-class precision spraying drone concept for larger agricultural fields. Platform details are to be confirmed.",
    applications: ["Precision spraying", "Large-field operations", "Crop monitoring"],
    features: ["Aerial application workflows", "Extended field coverage", "Agricultural IoT integration", "[Platform details to be confirmed]"],
    image: droneImage("agri-kisan-drone-medium"),
    imageAlt: "Agri Kisan Drone Medium precision spraying concept",
  },
  {
    slug: "2d-mapping-drone",
    name: "2D Mapping Drone",
    group: "industrial",
    tagline: "Survey and mapping drone concept",
    description: "A placeholder entry for a survey mapping drone concept for 2D mapping workflows. Aircraft, sensors and output formats are to be confirmed.",
    applications: ["Surveying and mapping", "Site documentation", "Topographic surveys"],
    features: ["Aerial mapping workflows", "Survey data collection", "Geospatial output", "[Platform details to be confirmed]"],
    image: droneImage("2d-mapping-drone"),
    imageAlt: "2D mapping drone for survey and mapping operations",
  },
  {
    slug: "5g-lidar-drone",
    name: "5G LiDAR Drone",
    group: "industrial",
    tagline: "Connectivity-enabled LiDAR scanning concept",
    description: "A placeholder entry for a LiDAR-equipped drone concept with connectivity workflows. Sensor suite and communication details are to be confirmed.",
    applications: ["3D mapping", "Infrastructure inspection", "Asset scanning"],
    features: ["LiDAR scanning workflows", "Connectivity integration", "Aerial inspection", "[Platform details to be confirmed]"],
    image: droneImage("5g-lidar-drone"),
    imageAlt: "5G LiDAR drone for scanning and inspection operations",
  },
  {
    slug: "paint-spraying-drone",
    name: "Paint Spraying Drone",
    group: "industrial",
    tagline: "Aerial coating application concept",
    description: "A placeholder entry for a paint spraying drone concept for industrial coating applications. Spray systems and safety workflows are to be confirmed.",
    applications: ["Industrial coating", "Infrastructure maintenance", "Surface treatment"],
    features: ["Aerial spraying workflows", "Coating application", "Industrial site support", "[Platform details to be confirmed]"],
    image: droneImage("paint-spraying-drone"),
    imageAlt: "Paint spraying drone for industrial coating applications",
  },
  {
    slug: "ndt-drone",
    name: "NDT Drone",
    group: "industrial",
    tagline: "Non-destructive testing inspection concept",
    description: "A placeholder entry for a non-destructive testing drone concept for industrial asset inspection. Sensor payloads and inspection methods are to be confirmed.",
    applications: ["Non-destructive testing", "Asset inspection", "Infrastructure monitoring"],
    features: ["NDT inspection workflows", "Aerial asset assessment", "Industrial IoT integration", "[Platform details to be confirmed]"],
    image: droneImage("ndt-drone"),
    imageAlt: "NDT drone for non-destructive testing inspections",
  },
  {
    slug: "solar-panel-cleaning-drone",
    name: "Solar Panel Cleaning Drone",
    group: "industrial",
    tagline: "Aerial solar maintenance concept",
    description: "A placeholder entry for a solar panel cleaning drone concept for solar farm maintenance. Cleaning systems and water management are to be confirmed.",
    applications: ["Solar farm maintenance", "Panel cleaning", "Renewable energy operations"],
    features: ["Aerial cleaning workflows", "Solar asset maintenance", "Field operations support", "[Platform details to be confirmed]"],
    image: droneImage("solar-panel-cleaning-drone"),
    imageAlt: "Solar panel cleaning drone for solar farm maintenance",
  },
  {
    slug: "intra-scan-boiler-inspection-drone",
    name: "Intra Scan Boiler Inspection Drone",
    group: "industrial",
    tagline: "Confined-space inspection concept",
    description: "A placeholder entry for a confined-space inspection drone concept for boiler and vessel inspection. Platform dimensions and sensor payloads are to be confirmed.",
    applications: ["Boiler inspection", "Confined-space assessment", "Industrial asset monitoring"],
    features: ["Confined-space inspection", "Internal asset scanning", "Industrial safety support", "[Platform details to be confirmed]"],
    image: droneImage("intra-scan-boiler-inspection-drone"),
    imageAlt: "Intra Scan boiler inspection drone for confined-space inspection",
  },
  {
    slug: "droni-drone",
    name: "Droni",
    group: "industrial",
    tagline: "General industrial drone concept",
    description: "A placeholder entry for a general-purpose industrial drone concept. Mission profile, payloads and operational limits are to be confirmed.",
    applications: ["Industrial inspection", "Aerial monitoring", "Site operations"],
    features: ["Aerial inspection workflows", "Industrial asset monitoring", "Operations support", "[Platform details to be confirmed]"],
    image: droneImage("droni-drone"),
    imageAlt: "Droni industrial drone concept",
  },
];

export function getDroneProduct(slug: string) {
  return droneProducts.find((product) => product.slug === slug);
}

export function getDroneProductsByGroup(group: DroneProduct["group"]) {
  return droneProducts.filter((product) => product.group === group);
}
