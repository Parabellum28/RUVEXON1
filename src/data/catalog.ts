import { smartAgricultureProducts } from "@/data/smart-agriculture";
import { iotProducts } from "@/data/iot-products";

export type Solution = {
  slug: string;
  name: string;
  shortName: string;
  eyebrow: string;
  title: string;
  description: string;
  overview: string;
  capabilities: string[];
  technology: string[];
  applications: string[];
  icon: string;
};

export const solutions: Solution[] = [
  {
    slug: "industry-4-0",
    name: "Industry 4.0",
    shortName: "Smart factory",
    eyebrow: "CONNECTED OPERATIONS",
    title: "Make every part of your factory work smarter.",
    description:
      "Connect production systems, people and operational data to build a clearer, more responsive manufacturing environment.",
    overview:
      "Industry 4.0 brings operational technology and digital systems together. RUVEXON helps teams plan the right mix of machine connectivity, industrial IoT, analytics and automation for their operations.",
    capabilities: ["Machine connectivity", "Production visibility", "Smart manufacturing", "Operations dashboards", "Workflow automation", "Digital twin foundations"],
    technology: ["Industrial IoT", "Edge computing", "OPC UA", "MQTT", "Data visualization", "Systems integration"],
    applications: ["Manufacturing", "Automotive", "FMCG", "Logistics", "Process industries"],
    icon: "factory",
  },
  {
    slug: "industrial-iot",
    name: "Industrial IoT",
    shortName: "Industrial IoT",
    eyebrow: "EDGE TO ENTERPRISE",
    title: "Bring industrial signals into focus.",
    description:
      "Connect equipment and sensors through practical edge and telemetry systems designed around your existing operations.",
    overview:
      "Industrial IoT gives operational teams a reliable way to collect, contextualize and use equipment data. Solutions can combine gateways, protocol integration, edge processing and cloud-ready data flows.",
    capabilities: ["IoT gateway integration", "Machine data acquisition", "Edge computing", "Telemetry pipelines", "Remote monitoring", "Protocol integration"],
    technology: ["MQTT", "Modbus", "OPC UA", "Custom TCP", "Edge devices", "Industrial sensors"],
    applications: ["Connected machines", "Remote assets", "Utilities", "Plant monitoring", "Equipment telemetry"],
    icon: "radio",
  },
  {
    slug: "ai-computer-vision",
    name: "AI & Computer Vision",
    shortName: "Computer vision",
    eyebrow: "SEE MORE. KNOW SOONER.",
    title: "Tailored AI & Vision Systems that detect what the human eye misses.",
    description:
      "Apply camera-based intelligence to inspection, counting and monitoring workflows with people in control.",
    overview:
      "Computer vision can help teams inspect products, interpret scenes and monitor processes. RUVEXON works across image capture, model integration and application workflows to make visual data useful.",
    capabilities: ["Visual inspection", "Defect detection", "Product counting", "Image analytics", "ANPR workflows", "Edge vision integration"],
    technology: ["Industrial cameras", "Computer vision", "Edge AI", "Image analytics", "Model deployment", "Data pipelines"],
    applications: ["Quality inspection", "Production lines", "Access workflows", "Inventory counting", "Safety monitoring"],
    icon: "scan-eye",
  },
  {
    slug: "smart-agriculture",
    name: "Smart Agriculture & Precision Farming",
    shortName: "Smart agriculture",
    eyebrow: "PRECISION IN THE FIELD",
    title: "Smart Agriculture & Precision Farming Solutions",
    description:
      "Connect soil observations, climate context and field equipment in practical workflows for more informed agricultural operations.",
    overview:
      "Precision agriculture brings field observations and equipment status together so growers can review changing conditions with more context. A suitable system depends on crop, soil, connectivity, power and existing equipment.",
    capabilities: ["Agriculture Automation", "Smart Crop Monitoring", "Intelligent Irrigation", "Climate-Smart Farming", "Nutrient Management", "Remote Monitoring & Control"],
    technology: ["Soil sensors", "Weather monitoring", "RS485 Modbus", "LoRaWAN", "MQTT", "Field dashboards"],
    applications: ["Open-field crop monitoring", "Greenhouses", "Irrigation planning", "Plantations and horticulture", "Soil and nutrient observation", "Distributed farm equipment"],
    icon: "sprout",
  },
  {
    slug: "ai-automation",
    name: "AI/ML Automation",
    shortName: "AI automation",
    eyebrow: "INTELLIGENCE IN THE LOOP",
    title: "Move from raw data to responsive operations.",
    description:
      "Use machine learning and thoughtful automation workflows to help teams detect patterns and act with confidence.",
    overview:
      "AI/ML automation combines operational data, models and workflow logic. RUVEXON can help shape use cases such as predictive maintenance, intelligent monitoring and decision support.",
    capabilities: ["Predictive maintenance workflows", "Intelligent monitoring", "Anomaly detection", "Model integration", "Automation orchestration", "Human-in-the-loop review"],
    technology: ["Machine learning", "Time-series data", "Edge AI", "Event processing", "Workflow automation", "Model operations"],
    applications: ["Asset health", "Quality operations", "Process monitoring", "Service workflows", "Operations planning"],
    icon: "brain-circuit",
  },
  {
    slug: "enterprise-pharma-it",
    name: "Enterprise & Pharma IT",
    shortName: "Enterprise & pharma IT",
    eyebrow: "DIGITAL WORKFLOWS",
    title: "Bring complex business workflows into alignment.",
    description:
      "Support procurement, vendor and laboratory operations with software shaped around the way teams work.",
    overview:
      "Enterprise and pharmaceutical operations rely on traceable processes and connected information. Digital systems can support procurement, tenders, RFQs, reverse auctions, vendor management, LIMS and laboratory inventory.",
    capabilities: ["Procurement software", "Tender and RFQ workflows", "Reverse auctions", "Vendor management", "LIMS workflows", "Laboratory inventory"],
    technology: ["Workflow software", "Business systems integration", "Data management", "Role-based workflows", "Reporting", "Laboratory systems"],
    applications: ["Enterprise procurement", "Pharmaceutical operations", "Research labs", "Quality teams", "Laboratory inventory"],
    icon: "flask-conical",
  },
  {
    slug: "water-management",
    name: "Water Management",
    shortName: "Water management",
    eyebrow: "MEASURE. MONITOR. MANAGE.",
    title: "Make water infrastructure more observable.",
    description:
      "Connect meters, I/O modules and telemetry to support visibility across distributed water systems.",
    overview:
      "Digital water management makes it easier to collect readings and monitor distributed infrastructure. Systems can combine digital water meters, water I/O modules and remote telemetry.",
    capabilities: ["Digital water metering", "Water I/O modules", "Remote telemetry", "Consumption monitoring", "Infrastructure integration", "Operations dashboards"],
    technology: ["Digital meters", "I/O modules", "Telemetry", "Industrial IoT", "Edge gateways", "Data visualization"],
    applications: ["Water utilities", "Building operations", "Agriculture", "Industrial water", "Distributed infrastructure"],
    icon: "droplets",
  },
];

export type Platform = {
  slug: string;
  name: string;
  verb: string;
  title: string;
  description: string;
  overview: string;
  capabilities: string[];
  technologies: string[];
  applications: string[];
  accent: string;
};

export const platforms: Platform[] = [
  {
    slug: "simlabs",
    name: "SIMLABS",
    verb: "SIMULATE",
    title: "Test ideas before they meet the real world.",
    description: "Robotics simulation and digital twin workflows for exploring, testing and training in virtual environments.",
    overview: "SIMLABS is RUVEXON's simulation platform concept: a way to bring robot models, virtual environments and test workflows together. It can support early design exploration, repeatable testing and simulation-informed development.",
    capabilities: ["Robotics simulation", "Digital twins", "Virtual environments", "Robot testing", "Simulation-based training", "Scenario development"],
    technologies: ["NVIDIA Isaac Sim", "Gazebo", "Webots", "MuJoCo"],
    applications: ["Robot prototyping", "Perception development", "Motion testing", "Operator training", "Digital twin exploration"],
    accent: "blue",
  },
  {
    slug: "arc",
    name: "ARC",
    verb: "CONTROL",
    title: "Give autonomous systems a reliable way to act.",
    description: "A modular robotics control concept for perception, localization, planning, motion and mission logic.",
    overview: "ARC represents a modular approach to robot control, connecting sensors and autonomy components with the right safety and mission logic for each system. Implementation choices depend on the robot and operating environment.",
    capabilities: ["Perception and localization", "Camera, LiDAR and IMU integration", "3D mapping", "Path and trajectory planning", "Motion control", "Safety filters and mission logic"],
    technologies: ["ROS 2", "Nav2", "MoveIt", "PX4", "ArduPilot"],
    applications: ["Mobile robotics", "Manipulation", "Aerial robotics", "Autonomous inspection", "Research platforms"],
    accent: "teal",
  },
  {
    slug: "nexus",
    name: "NEXUS",
    verb: "CONNECT",
    title: "Keep robots, operators and data connected.",
    description: "A connectivity and fleet operations concept for telemetry, teleoperation and learning from missions.",
    overview: "NEXUS brings robot connectivity and operations into a clear workflow. Depending on the system, it can connect telemetry, remote operations, mission recording and failure analysis across fleets.",
    capabilities: ["Robot connectivity", "Fleet monitoring", "Teleoperation", "Remote operations", "Telemetry and data collection", "Mission replay and failure analysis"],
    technologies: ["ROS 2", "OPC UA", "Modbus", "MQTT", "Custom TCP", "Vendor SDKs"],
    applications: ["Robot fleets", "Remote sites", "Operations teams", "Mission review", "Service and maintenance"],
    accent: "navy",
  },
];

export type Product = {
  slug: string;
  name: string;
  category: string;
  description: string;
  overview: string;
  capabilities: string[];
  technology: string[];
  applications: string[];
  icon: string;
  placeholder?: boolean;
  droneGroup?: "precision-agriculture" | "industrial";
};

export const products: Product[] = [
  ...iotProducts.map((product) => ({
    slug: product.slug,
    name: product.name,
    category: product.category,
    description: product.description,
    overview: product.overview.join(" "),
    capabilities: product.capabilities.map((capability) => capability.title),
    technology: product.technologies,
    applications: product.applications,
    icon: product.icon,
  })),
  { slug: "ai-vision-camera", name: "AI vision camera", category: "MACHINE VISION", description: "A camera-based vision concept for inspection and image analytics workflows.", overview: "A camera-based concept for visual inspection and image analytics, shaped around image capture, model workflows and human review.", capabilities: ["Visual inspection", "Image analytics", "Edge vision integration", "[Model details to be confirmed]"], technology: ["Industrial cameras", "Computer vision", "Edge AI", "[Integration details to be confirmed]"], applications: ["Quality inspection", "Production lines", "Visual monitoring"], icon: "scan-eye" },
  ...smartAgricultureProducts.map((product) => ({
    slug: product.slug,
    name: product.name,
    category: product.category,
    description: product.description,
    overview: product.overview.join(" "),
    capabilities: product.capabilities.map((capability) => capability.title),
    technology: product.specifications?.map((specification) => specification.label) ?? product.capabilities.map((capability) => capability.title),
    applications: product.applications,
    icon: product.icon,
  })),
  { slug: "smart-agriculture-monitoring", name: "Smart agriculture monitoring", category: "AGRICULTURE", description: "A connected field-monitoring concept for environmental and crop data.", overview: "A connected field-monitoring concept that can bring environmental and crop data into a clearer operations view.", capabilities: ["Field data collection", "Environmental monitoring", "Crop-health analysis", "[Sensor details to be confirmed]"], technology: ["Agri IoT", "Environmental sensors", "Data visualization", "[Platform details to be confirmed]"], applications: ["Field operations", "Greenhouses", "Crop monitoring"], icon: "leaf" },
  { slug: "digital-water-meter", name: "Digital water meter", category: "WATER INFRASTRUCTURE", description: "A digital metering concept for connected water monitoring.", overview: "A digital metering concept for connected water monitoring and infrastructure visibility. Meter specifications and interfaces require confirmation.", capabilities: ["Digital water readings", "Infrastructure connectivity", "[Metering details to be confirmed]"], technology: ["Digital metering", "Telemetry", "[Protocol details to be confirmed]"], applications: ["Water utilities", "Building operations", "Distributed infrastructure"], icon: "droplets" },
  { slug: "robotics-software-platforms", name: "Robotics software platforms", category: "ROBOTICS", description: "Explore the SIMLABS, ARC and NEXUS platform concepts.", overview: "A grouping of RUVEXON platform concepts covering simulation, control and connectivity for robotics lifecycle workflows.", capabilities: ["Simulation workflows", "Robot control concepts", "Connectivity and fleet operations"], technology: ["ROS 2 ecosystem", "Simulation tools", "Robot connectivity"], applications: ["Robot prototyping", "Autonomous systems", "Robot operations"], icon: "bot" },
  { slug: "precision-agriculture-drone", name: "Precision agriculture drone", category: "DRONE SYSTEMS", description: "A drone platform concept for precision spraying, crop monitoring and agricultural field operations.", overview: "A placeholder entry for RUVEXON's precision agriculture drone portfolio. Aircraft type, payloads, spray systems and operational limits are to be confirmed.", capabilities: ["Precision spraying workflows", "Crop monitoring", "Smart farming applications", "Agricultural field operations", "[Platform details to be confirmed]"], technology: ["Aerial platforms", "Precision application systems", "Agricultural IoT integration", "[Payload details to be confirmed]"], applications: ["Crop monitoring", "Precision spraying", "Field scouting", "Smart farming"], icon: "sprout", placeholder: true, droneGroup: "precision-agriculture" },
  { slug: "industrial-inspection-drone", name: "Industrial inspection drone", category: "DRONE SYSTEMS", description: "A drone platform concept for infrastructure inspection, surveying, mapping and industrial asset monitoring.", overview: "A placeholder entry for RUVEXON's industrial drone portfolio. Aircraft type, sensors, certifications and operational limits are to be confirmed.", capabilities: ["Infrastructure inspection", "Surveying and mapping", "Industrial asset monitoring", "Aerial inspection operations", "[Platform details to be confirmed]"], technology: ["Aerial platforms", "Inspection sensors", "Mapping workflows", "Industrial IoT integration", "[Payload details to be confirmed]"], applications: ["Infrastructure inspection", "Surveying and mapping", "Industrial asset monitoring", "Aerial inspection operations"], icon: "scan-eye", placeholder: true, droneGroup: "industrial" },
];

export const engineeringServices = [
  { id: "simulation", number: "01", name: "Simulation & digital twins", description: "Explore virtual environments, robot models and test scenarios to support development and evaluation.", points: ["Simulation environment planning", "Robot model integration", "Digital twin foundations", "Scenario-based evaluation"] },
  { id: "robotics", number: "02", name: "ROS 2 & robotics development", description: "Develop the perception, planning, control and mission components that make a robot useful in its environment.", points: ["ROS 2 architecture", "Perception and sensor integration", "Navigation and motion planning", "Mission logic and safety considerations"] },
  { id: "integration", number: "03", name: "Architecture & systems integration", description: "Bring hardware, software and operational workflows together with an architecture shaped around the actual system.", points: ["System architecture", "Interface and protocol integration", "Industrial and robot connectivity", "Verification and integration planning"] },
];

export const engineeringServicesDescription =
  "From simulation and robotics software to system architecture and integration, thoughtful engineering for connected, intelligent systems.";

export const productsDescription =
  "Explore illustrative concepts across industrial sensing, connected operations, agriculture, water infrastructure and robotics.";

export const industries = [
  "Manufacturing", "Automotive", "Logistics", "FMCG", "Oil & gas", "Agriculture",
  "Healthcare", "Life sciences", "Research laboratories", "Water infrastructure",
];

export const faqs = [
  { question: "What does RUVEXON do?", answer: "RUVEXON focuses on intelligent engineering across robotics, industrial automation, Industrial IoT and AI systems. This site describes areas of capability and illustrative product and platform concepts." },
  { question: "Can solutions work with existing equipment?", answer: "Integration depends on the equipment, available interfaces and operating requirements. A discovery conversation can help establish a practical approach for your environment." },
  { question: "Are SIMLABS, ARC and NEXUS proprietary products?", answer: "They are presented here as RUVEXON platform concepts. The technology references on each page are ecosystem examples and are not claims of proprietary ownership." },
  { question: "Can you support a project from concept through integration?", answer: "Engineering services can span simulation, robotics software, system architecture and integration. Scope and delivery are defined around each project." },
  { question: "How do I discuss a project?", answer: "Use the contact form to share a few details so the RUVEXON team can follow up." },
];

export const insights = [
  { category: "FIELD NOTE · SAMPLE", title: "Designing a practical path from machine data to action", excerpt: "A sample editorial topic on making connected operations useful to the people running them.", read: "5 MIN READ" },
  { category: "ENGINEERING · SAMPLE", title: "What to consider before building a mobile robot stack", excerpt: "A sample overview of the decisions behind sensing, control and mission workflows.", read: "7 MIN READ" },
  { category: "PERSPECTIVE · SAMPLE", title: "Starting a computer vision project with the right questions", excerpt: "A sample perspective on image capture, operational context and human review.", read: "4 MIN READ" },
];

export const solutionFaqs = [
  { question: "How is a solution scoped?", answer: "Scope begins with your operating environment, existing systems and intended outcomes. The right components and integration path are defined from there." },
  { question: "Can this integrate with our current systems?", answer: "Potential integration depends on available interfaces and system constraints. Compatibility should be confirmed during technical discovery." },
  { question: "Are the products and examples on this site available specifications?", answer: "Product cards are illustrative concepts and do not imply published specifications, pricing or performance guarantees." },
];
