import { homeHeroSlides } from "@/data/home-hero";

export type SmartAgricultureStage = {
  title: string;
  description: string;
};

export type SmartAgricultureLayer = {
  id: string;
  name: string;
  description: string;
  items: string[];
};

export type SmartAgricultureFaq = {
  question: string;
  answer: string;
};

export type SmartAgricultureProduct = {
  slug: string;
  name: string;
  category: string;
  description: string;
  overview: string[];
  icon: string;
  metaTitle: string;
  metaDescription: string;
  capabilities: { title: string; description: string }[];
  applications: string[];
  relatedSlugs: string[];
  measurements?: string[];
  variants?: { name: string; description: string }[];
  comparison?: {
    columns: string[];
    rows: { label: string; values: string[] }[];
  };
  indices?: { name: string; formula: string; description: string }[];
  integrations?: { title: string; description: string }[];
  specifications?: { label: string; value: string; note?: string }[];
  fieldGuidance?: { title: string; description: string }[];
  components?: { name: string; description: string }[];
  workflow?: SmartAgricultureStage[];
  faqs?: SmartAgricultureFaq[];
  verificationNotes?: string[];
};

const agricultureVisual = homeHeroSlides.find((slide) => slide.id === "smart-agriculture");
if (!agricultureVisual) {
  throw new Error("Smart Agriculture content is missing its agricultural hero visual");
}

export const smartAgricultureHub = {
  slug: "smart-agriculture",
  href: "/smart-agriculture",
  name: "Smart Agriculture & Precision Farming Solutions",
  eyebrow: "PRECISION IN THE FIELD",
  title: "Smart Agriculture & Precision Farming Solutions",
  description:
    "Connect soil observations, climate context and field equipment in practical workflows for more informed agricultural operations.",
  metaTitle: "Smart Agriculture & Precision Farming Solutions",
  metaDescription:
    "Explore RUVEXON smart agriculture concepts for soil sensing, irrigation automation, crop monitoring and connected field operations.",
  heroImage: agricultureVisual.image,
  heroAlt: agricultureVisual.imageAlt,
  introTitle: "Make field conditions easier to understand and act on.",
  intro: [
    "Precision agriculture brings field observations and equipment status together so growers can review changing conditions with more context. RUVEXON's agriculture pages describe reference concepts for sensing, irrigation coordination and remote operations.",
    "A suitable system depends on crop, soil, connectivity, power and existing equipment. Sensor models, thresholds, interfaces and automation behavior should be confirmed for each farm before they are specified.",
  ],
  capabilities: [
    {
      title: "Agriculture Automation",
      description:
        "Explore automated irrigation, fertiliser dosing and field-operation workflows shaped around equipment, operating rules and human oversight.",
    },
    {
      title: "Smart Crop Monitoring",
      description:
        "Bring soil moisture, temperature, humidity and nutrient observations into a connected field-monitoring view.",
    },
    {
      title: "Intelligent Irrigation",
      description:
        "Coordinate water distribution and irrigation schedules using agreed field inputs, thresholds and equipment controls.",
    },
    {
      title: "Climate-Smart Farming",
      description:
        "Use weather-station and microclimate observations to add environmental context to farm planning.",
    },
    {
      title: "Nutrient Management",
      description:
        "Review soil NPK and pH observations to support informed nutrient-management decisions.",
    },
    {
      title: "Remote Monitoring & Control",
      description:
        "Explore dashboards, alerts and mobile-based device controls where connectivity and the selected hardware support them.",
    },
  ],
  layers: [
    {
      id: "application",
      name: "Application & Dashboard Layer",
      description:
        "Operator-facing tools present field status and provide controls permitted by the deployment.",
      items: ["Web dashboard", "Mobile application", "Push notifications", "Manual device control"],
    },
    {
      id: "cloud",
      name: "Cloud Analytics & Database",
      description:
        "A service layer can process telemetry, record events and apply agreed irrigation rules.",
      items: ["Telemetry processing", "Event logs", "Irrigation thresholds", "SQL data storage"],
    },
    {
      id: "connectivity",
      name: "Connectivity & Gateway Layer",
      description:
        "Gateways and communication links carry selected field data to the applications that need it.",
      items: ["LoRaWAN", "MQTT", "RS485 Modbus", "Cellular communication"],
    },
    {
      id: "sensing",
      name: "Sensing & Edge Layer",
      description:
        "Field devices collect environmental observations and expose status from connected controllers.",
      items: ["Soil sensors", "Weather monitoring devices", "pH and EC probes", "Agricultural field controllers"],
    },
  ] satisfies SmartAgricultureLayer[],
  workflow: [
    {
      title: "Understand the field",
      description:
        "Map crops, zones, soil conditions, available power, communications and the decisions growers need to make.",
    },
    {
      title: "Collect observations",
      description:
        "Gather selected soil, crop and weather readings using devices and placements validated for the site.",
    },
    {
      title: "Connect & interpret",
      description:
        "Route available telemetry through a suitable gateway and review it against agreed operating thresholds.",
    },
    {
      title: "Coordinate field actions",
      description:
        "Present schedules, alerts or permitted equipment controls for operator review and the agreed automation logic.",
    },
    {
      title: "Review & refine",
      description:
        "Use event history and field feedback to assess the setup and adjust rules with the farm team.",
    },
  ] satisfies SmartAgricultureStage[],
  applications: [
    "Open-field crop monitoring",
    "Greenhouses and controlled environments",
    "Irrigation planning",
    "Plantations and horticulture",
    "Soil and nutrient observation",
    "Distributed farm equipment",
  ],
  faqs: [
    {
      question: "Can sensor readings operate irrigation automatically?",
      answer:
        "They can be considered as inputs to an automation design. Sensor selection, thresholds, valve and pump interfaces, fail-safe behavior and operator approval need to be established for the particular site.",
    },
    {
      question: "Does remote monitoring require a cloud connection?",
      answer:
        "Remote access depends on the selected gateway, communications, power and application design. Local monitoring or control may be considered where the installation requires it.",
    },
    {
      question: "Are the specifications on the product pages confirmed RUVEXON hardware specifications?",
      answer:
        "No. Source-dependent values and interfaces are identified as reference information and must be checked against the exact RUVEXON configuration before purchase or deployment.",
    },
    {
      question: "Can the system connect to an existing pump or farm platform?",
      answer:
        "Potential integration depends on available controller interfaces, protocols, network conditions and the farm's operating requirements. Compatibility should be verified before implementation.",
    },
  ] satisfies SmartAgricultureFaq[],
  gatewayNote:
    "The Agricultural IoT Gateway is a separate connectivity product; select a variant and verify its supported interfaces against the field devices.",
};

const sharedProductFaqs: SmartAgricultureFaq[] = [
  {
    question: "Are reference specifications confirmed RUVEXON product specifications?",
    answer:
      "No. Values and interfaces taken from public reference material are marked for verification. Confirm the offered model and its documentation before specifying it.",
  },
  {
    question: "Can the device connect to a farm dashboard?",
    answer:
      "Integration depends on the selected device, gateway, communication link and dashboard interfaces. Validate the complete data path and remote-control permissions for the deployment.",
  },
];

export const smartAgricultureProducts: SmartAgricultureProduct[] = [
  {
    slug: "agri-lens",
    name: "AgriLens — AI Plant Health Monitor",
    category: "PLANT HEALTH & SPECTRAL ANALYSIS",
    description:
      "A reference concept for non-destructive optical plant assessment and vegetation-index workflows.",
    overview: [
      "AgriLens is described in the reference material as a handheld optical monitor that reads reflected light from leaves without removing or damaging the sample. Spectral observations can be used to calculate vegetation indices for crop-health review.",
      "The three named variants use different sensor technologies and spectral coverage. Their values below reproduce source-published information for comparison only; they are not confirmation that RUVEXON supplies these configurations.",
    ],
    icon: "scan-eye",
    metaTitle: "AgriLens AI Plant Health Monitor | RUVEXON",
    metaDescription:
      "Explore the AgriLens concept, Basic, Pro and Pro+ sensor variants, spectral comparisons, vegetation indices and Android integration considerations.",
    capabilities: [
      {
        title: "Non-destructive optical scanning",
        description:
          "Capture reflected-light observations from a leaf without destructive sampling, subject to the selected optical configuration.",
      },
      {
        title: "Vegetation-index review",
        description:
          "Use red, green, red-edge and near-infrared observations to calculate selected vegetation indices.",
      },
      {
        title: "AI-assisted plant-health research",
        description:
          "The Pro+ reference variant describes AI-assisted disease identification; model scope and validation require confirmation.",
      },
      {
        title: "Android application workflow",
        description:
          "Reference material describes an Android application for viewing readings. Compatibility and connection details must be verified.",
      },
    ],
    variants: [
      {
        name: "AgriLens Basic",
        description:
          "A compact multispectral option based on the AS7341 sensor, described for chlorophyll response and NDVI/GNDVI observations.",
      },
      {
        name: "AgriLens Pro",
        description:
          "An AS7265x multispectral option with broader visible-to-near-infrared coverage and NDRE in the listed index set.",
      },
      {
        name: "AgriLens Pro+",
        description:
          "A Hamamatsu C12880MA spectrometer option with a denser spectral sample and reference-listed AI-assisted disease analysis.",
      },
    ],
    comparison: {
      columns: ["AgriLens Basic", "AgriLens Pro", "AgriLens Pro+"],
      rows: [
        {
          label: "Reference spectral range",
          values: ["415–680 nm + Clear/NIR", "410–940 nm", "340–850 nm (UV–Vis–NIR)"],
        },
        {
          label: "Reference spectral channels",
          values: ["11 channels", "18 channels", "256 channels (288-pixel array)"],
        },
        {
          label: "Sensor technology listed",
          values: ["AS7341 spectral colour sensor", "AS7265x multispectral sensor", "Hamamatsu C12880MA spectrometer"],
        },
        {
          label: "Listed vegetation indices",
          values: ["NDVI, GNDVI", "NDVI, GNDVI, NDRE", "NDVI, GNDVI, NDRE and custom indices"],
        },
        {
          label: "AI-assisted disease identification",
          values: ["Not listed", "Not listed", "Listed for reference; verify model and scope"],
        },
      ],
    },
    indices: [
      {
        name: "NDVI",
        formula: "(NIR − Red) / (NIR + Red)",
        description:
          "Compares near-infrared reflectance with red-light response as one indicator used to review green vegetation.",
      },
      {
        name: "GNDVI",
        formula: "(NIR − Green) / (NIR + Green)",
        description:
          "Uses the green band in place of red and can provide a complementary view of vegetation and chlorophyll response.",
      },
      {
        name: "NDRE",
        formula: "(NIR − Red Edge) / (NIR + Red Edge)",
        description:
          "Uses a red-edge band with near-infrared response and is commonly considered when assessing canopy and chlorophyll variation.",
      },
    ],
    integrations: [
      {
        title: "Android application",
        description:
          "The source describes Android application integration for spectra and index readings. Confirm the supported Android versions, connection method and application availability.",
      },
      {
        title: "AI-assisted identification",
        description:
          "Disease identification is associated with the Pro+ reference variant only. Dataset coverage, supported crops, evaluation method and appropriate agronomist review remain to be confirmed.",
      },
    ],
    applications: [
      "Crop-health observation",
      "Agronomy and field research",
      "Plant phenotyping",
      "Vegetation-index review",
      "Greenhouse monitoring",
      "Nutrient and irrigation decision support",
    ],
    relatedSlugs: ["7-in-1-soil-sensor", "soil-moisture-sensor", "soil-npk-sensor"],
    verificationNotes: [
      "Sensor models, spectral ranges, channel counts, app compatibility and AI-disease functionality are source-reported values; verify them against any RUVEXON offer.",
      "Vegetation indices are observations, not a diagnosis or guaranteed agronomic recommendation.",
    ],
    faqs: sharedProductFaqs,
  },
  {
    slug: "7-in-1-soil-sensor",
    name: "7-in-1 Smart Soil Sensor",
    category: "MULTI-PARAMETER SOIL MONITORING",
    description:
      "A reference concept that combines seven soil observations for spot checks or connected monitoring.",
    overview: [
      "The 7-in-1 concept brings moisture, temperature, pH, electrical conductivity and the three primary nutrient readings into one soil-health workflow. Digital readings can support field review and, for an IoT configuration, ongoing monitoring.",
      "A handheld meter and a standalone IoT device serve different operating patterns. The model, measurement ranges, calibration approach and data interval should be confirmed for the selected configuration.",
    ],
    icon: "sprout",
    metaTitle: "7-in-1 Smart Soil Sensor | RUVEXON",
    metaDescription:
      "Review the seven soil measurements, handheld and standalone IoT variants, Modbus integration and source-dependent technical notes.",
    capabilities: [
      {
        title: "Seven soil measurements",
        description:
          "Moisture, temperature, pH, EC, nitrogen, phosphorus and potassium are the seven parameters listed for the reference device.",
      },
      {
        title: "Digital soil readings",
        description:
          "Use a handheld variant for field checks or assess an IoT variant for continuous collection where the configuration supports it.",
      },
      {
        title: "Connected data path",
        description:
          "RS485 Modbus RTU is listed in the reference material; wiring, register map and gateway compatibility need verification.",
      },
    ],
    measurements: [
      "Soil moisture",
      "Soil temperature",
      "Soil pH",
      "Electrical conductivity (EC)",
      "Nitrogen (N)",
      "Phosphorus (P)",
      "Potassium (K)",
    ],
    variants: [
      {
        name: "Handheld device",
        description:
          "A portable option for operator-led readings and field checks; display, sampling process and measurement units require confirmation.",
      },
      {
        name: "Standalone IoT device",
        description:
          "A connected option described for ongoing soil monitoring; power, telemetry interval, gateway and cloud path depend on the selected system.",
      },
    ],
    specifications: [
      {
        label: "Measurements",
        value: "Moisture, temperature, pH, EC, N, P and K",
      },
      {
        label: "Communication",
        value: "RS485 Modbus RTU",
        note: "Reference-listed; validate the offered model, wiring and register map.",
      },
      {
        label: "Ingress protection",
        value: "IP68",
        note: "Published in the reference material; verify the exact RUVEXON hardware configuration.",
      },
      {
        label: "Measurement ranges and accuracy",
        value: "Not specified here",
        note: "Confirm the model datasheet, calibration and soil-dependent measurement behavior.",
      },
    ],
    integrations: [
      {
        title: "Controller and gateway integration",
        description:
          "The source references Modbus RTU and common controller ecosystems. Validate the register map and the gateway or PLC interface before integration.",
      },
      {
        title: "Continuous monitoring",
        description:
          "Cloud logging and alerts depend on the standalone model, power, network coverage and platform integration selected for the deployment.",
      },
    ],
    applications: [
      "Soil-health assessment",
      "Precision agriculture",
      "Greenhouse monitoring",
      "Nutrient-management review",
      "Irrigation planning",
    ],
    relatedSlugs: ["soil-moisture-sensor", "soil-npk-sensor", "soil-ph-sensor"],
    verificationNotes: [
      "IP rating, Modbus behavior, measurement ranges, accuracy and continuous-monitoring features must be confirmed for the exact offered device.",
    ],
    faqs: sharedProductFaqs,
  },
  {
    slug: "smart-agricultural-motor-controller",
    name: "Smart Agricultural Motor Controller",
    category: "AGRICULTURAL AUTOMATION",
    description:
      "A connected pump-control concept for remote operation, scheduling and field-equipment status.",
    overview: [
      "An agricultural motor controller can provide a controlled interface for pump operation and irrigation schedules. Reference material describes remote ON/OFF, SMS commands, power-availability checks and current/voltage status.",
      "The communication link, motor compatibility, switching limits and protective behavior are configuration-dependent. Control permissions and fault handling should be reviewed with the farm operator and electrical installer.",
    ],
    icon: "activity",
    metaTitle: "Smart Agricultural Motor Controller | RUVEXON",
    metaDescription:
      "Explore a motor-controller concept for remote pump operation, scheduling, SMS control, power checks, telemetry and valve feedback.",
    capabilities: [
      {
        title: "Remote motor ON/OFF",
        description:
          "Provide a remote command path for pump operation when the selected controller and installation support it.",
      },
      {
        title: "Programmable scheduling",
        description:
          "Coordinate operating windows around farm schedules and approved irrigation rules.",
      },
      {
        title: "SMS-based operation",
        description:
          "SMS commands are listed in the reference material; availability depends on the chosen communications module and service.",
      },
      {
        title: "Power and electrical status",
        description:
          "Power availability and current/voltage monitoring are reference capabilities requiring model and measurement details to be confirmed.",
      },
      {
        title: "Gate-valve status feedback",
        description:
          "A status path can report valve state where the selected valve controller exposes a compatible interface.",
      },
    ],
    specifications: [
      {
        label: "Control modes",
        value: "Remote ON/OFF, scheduling and SMS are reference-listed",
        note: "Confirm which modes are present in the RUVEXON configuration.",
      },
      {
        label: "Communication",
        value: "LoRaWAN is listed in the reference material",
        note: "Verify radio region, gateway, coverage and network requirements.",
      },
      {
        label: "Power checks",
        value: "Power availability and current/voltage status are described",
        note: "Measurement ranges, phases, protection and thresholds are not specified here.",
      },
      {
        label: "Gate-valve feedback",
        value: "Reference integration concept",
        note: "Confirm the supported valve interface and feedback states.",
      },
    ],
    integrations: [
      {
        title: "Pump and electrical installation",
        description:
          "Confirm pump type, supply, switching arrangement, protection, isolation and installation requirements with a qualified electrical professional.",
      },
      {
        title: "LoRaWAN and remote services",
        description:
          "LoRaWAN and SMS are reference options, not a confirmed RUVEXON bill of materials. Validate coverage, gateway and messaging dependencies.",
      },
    ],
    applications: [
      "Agricultural pump operation",
      "Irrigation scheduling",
      "Remote field equipment",
      "Greenhouses and plantations",
      "Motor and valve status review",
    ],
    relatedSlugs: ["smart-irrigation-system", "soil-moisture-sensor", "7-in-1-soil-sensor"],
    verificationNotes: [
      "Voltage, phase, switching capacity, enclosure rating, protection features and supported motor types require confirmation before selection.",
      "Remote controls must be designed with operator authorization, safe states and local electrical requirements in mind.",
    ],
    faqs: sharedProductFaqs,
  },
  {
    slug: "smart-irrigation-system",
    name: "Smart Irrigation System",
    category: "INTEGRATED FIELD AUTOMATION",
    description:
      "An integrated automation concept connecting pump, gate-valve and gateway controllers.",
    overview: [
      "The Smart Irrigation System is presented as an integrated solution rather than a standalone sensor. The reference architecture combines a motor controller, gate-valve controller and gateway controller to coordinate field equipment and expose status to an operator interface.",
      "Schedules, remote commands and dashboard views depend on the selected controllers, communications and site configuration. The system should be designed with manual override, safe operating states and the farm's water-distribution plan in view.",
    ],
    icon: "droplets",
    metaTitle: "Smart Irrigation System | Connected Field Automation | RUVEXON",
    metaDescription:
      "Explore an integrated irrigation automation concept with motor, gate-valve and gateway controllers, remote monitoring and a five-stage workflow.",
    capabilities: [
      {
        title: "Automated pump operation",
        description:
          "Coordinate pump run commands with approved schedules and the connected motor controller.",
      },
      {
        title: "Remote gate-valve control",
        description:
          "Manage selected valve commands and status where the gate-valve controller and field installation support them.",
      },
      {
        title: "Centralised monitoring",
        description:
          "Bring device state, events and operator alerts into a central view where supported by the gateway and application.",
      },
      {
        title: "Irrigation scheduling",
        description:
          "Configure schedules or thresholds after validating sensor inputs, zone behavior and operator requirements.",
      },
      {
        title: "Web and mobile dashboard integration",
        description:
          "Dashboard and mobile access depend on the gateway, communication link, application and access-control design.",
      },
    ],
    components: [
      {
        name: "Motor Controller",
        description:
          "Receives permitted pump commands and reports the status made available by the connected controller.",
      },
      {
        name: "Gate Valve Controller",
        description:
          "Coordinates selected valve operations and feedback for the irrigation zones in scope.",
      },
      {
        name: "Gateway Controller",
        description:
          "Acts as the communication bridge between field controllers and the selected dashboard or data service.",
      },
    ],
    workflow: [
      {
        title: "Review zones & equipment",
        description:
          "Map the pump, valves, irrigation zones, available communications and operator procedures.",
      },
      {
        title: "Set operating rules",
        description:
          "Agree on schedules, thresholds, permissions, alerts and manual-override behavior.",
      },
      {
        title: "Coordinate pump & valves",
        description:
          "Route permitted commands through the selected motor and gate-valve controllers.",
      },
      {
        title: "Monitor through gateway",
        description:
          "Collect controller status and events through the gateway communication path.",
      },
      {
        title: "Review & adjust",
        description:
          "Use dashboard information and field feedback to review the schedule with the farm operator.",
      },
    ],
    integrations: [
      {
        title: "Gateway communication",
        description:
          "The gateway's radio, cellular, local-network and cloud interfaces must be specified for the chosen installation.",
      },
      {
        title: "Web and mobile dashboards",
        description:
          "Remote monitoring, alerts and control require a compatible application, access policy and available network connection.",
      },
    ],
    applications: [
      "Multi-zone irrigation",
      "Plantations and horticulture",
      "Greenhouses",
      "Distributed pump and valve systems",
    ],
    relatedSlugs: ["smart-agricultural-motor-controller", "soil-moisture-sensor", "7-in-1-soil-sensor"],
    verificationNotes: [
      "This page describes an integration concept, not a confirmed packaged RUVEXON system. Confirm device availability, interfaces, gateway specifications and dashboard scope.",
      "No water-saving or crop-performance guarantee is implied.",
    ],
    faqs: sharedProductFaqs,
  },
  {
    slug: "soil-moisture-sensor",
    name: "Soil Moisture & Temperature Sensor",
    category: "SOIL & WATER OBSERVATION",
    description:
      "A field-sensing concept for volumetric water content and soil-temperature observations.",
    overview: [
      "A soil moisture sensor can provide volumetric water content (VWC) observations alongside soil temperature. The source describes capacitive measurement and handheld and standalone IoT variants for different field workflows.",
      "Wireless and cloud monitoring depend on the selected device, gateway and deployment. Soil texture, salinity, installation depth and calibration influence interpretation; verify placement and model-specific measurement limits.",
    ],
    icon: "sprout",
    metaTitle: "Soil Moisture & Temperature Sensor | RUVEXON",
    metaDescription:
      "Explore soil VWC and temperature monitoring concepts, capacitive sensing, handheld and IoT variants, field installation and irrigation terms.",
    capabilities: [
      {
        title: "Volumetric water content",
        description:
          "Review soil-water observations as VWC readings, with measurement range and calibration dependent on the selected probe.",
      },
      {
        title: "Soil-temperature monitoring",
        description:
          "Collect temperature observations at the chosen probe location and depth.",
      },
      {
        title: "Capacitive measurement",
        description:
          "The source describes a capacitive sensing principle; probe construction and soil-specific performance require verification.",
      },
      {
        title: "Handheld or connected operation",
        description:
          "Use a handheld variant for spot checks or evaluate an IoT variant for continuous telemetry where supported.",
      },
    ],
    measurements: ["Volumetric water content (VWC)", "Soil temperature"],
    variants: [
      {
        name: "Handheld variant",
        description:
          "An operator-led measurement workflow for field checks. Confirm the readout, units, calibration and intended soil conditions.",
      },
      {
        name: "Standalone IoT variant",
        description:
          "A connected monitoring option; wireless link, telemetry interval, gateway and cloud service depend on the deployed configuration.",
      },
    ],
    specifications: [
      {
        label: "Measurement",
        value: "Volumetric water content (VWC) and soil temperature",
      },
      {
        label: "Measurement principle",
        value: "Capacitive sensing is source-described",
        note: "Verify the selected probe design and calibration.",
      },
      {
        label: "Communication",
        value: "RS485 Modbus is listed in the reference material",
        note: "Confirm the model-specific protocol and register map.",
      },
      {
        label: "Wireless and cloud",
        value: "Where supported by the selected IoT system",
        note: "Requires a compatible gateway, network and platform integration.",
      },
    ],
    fieldGuidance: [
      {
        title: "Field Capacity",
        description:
          "The soil-water content remaining after excess water has drained under gravity following wetting. It is a useful reference point for interpreting soil-water status.",
      },
      {
        title: "Management Allowable Depletion",
        description:
          "The portion of plant-available water allowed to be depleted before irrigation is considered. The appropriate threshold depends on crop, soil, rooting depth and management practice.",
      },
      {
        title: "Placement and contact",
        description:
          "Place the probe in representative root-zone soil at the chosen depth and maintain good soil contact. Avoid large air gaps and validate placement for the crop and soil type.",
      },
    ],
    applications: [
      "Irrigation planning",
      "Root-zone monitoring",
      "Greenhouse and nursery operations",
      "Field trials and soil observation",
    ],
    relatedSlugs: ["7-in-1-soil-sensor", "soil-npk-sensor", "smart-irrigation-system"],
    verificationNotes: [
      "VWC and temperature ranges, resolution, accuracy, probe dimensions, supply and enclosure rating are not published here; confirm the selected model datasheet.",
    ],
    faqs: sharedProductFaqs,
  },
  {
    slug: "soil-npk-sensor",
    name: "Soil NPK Sensor",
    category: "NUTRIENT MONITORING",
    description:
      "A reference concept for connected soil nitrogen, phosphorus and potassium observations.",
    overview: [
      "A soil NPK sensor is intended to provide readings associated with nitrogen, phosphorus and potassium in a soil-monitoring workflow. Handheld and standalone IoT variants support different patterns of field observation.",
      "RS485 Modbus RTU and controller integrations are described in the reference material. Measurement ranges, units, calibration, soil influences and gateway/cloud behavior must be confirmed for the exact model.",
    ],
    icon: "flask-conical",
    metaTitle: "Soil NPK Sensor | Precision Nutrient Monitoring | RUVEXON",
    metaDescription:
      "Explore NPK soil monitoring, handheld and standalone variants, Modbus RTU, controller integration and source-dependent specifications.",
    capabilities: [
      {
        title: "Nitrogen observation",
        description:
          "Review nitrogen-related readings from the selected sensor model and confirm units and interpretation guidance.",
      },
      {
        title: "Phosphorus observation",
        description:
          "Collect phosphorus-related observations as part of a broader soil-health workflow.",
      },
      {
        title: "Potassium observation",
        description:
          "Bring potassium-related readings into field review where the selected device and soil conditions support them.",
      },
      {
        title: "Controller integration",
        description:
          "Assess Modbus RTU integration with PLCs, microcontrollers or an IoT gateway after confirming the register map.",
      },
    ],
    measurements: ["Nitrogen (N)", "Phosphorus (P)", "Potassium (K)"],
    variants: [
      {
        name: "Handheld variant",
        description:
          "Supports an operator-led sampling workflow. Confirm display, measurement units, calibration and sampling instructions.",
      },
      {
        name: "Standalone IoT variant",
        description:
          "An option for ongoing data collection where the device, power, gateway and network support connected monitoring.",
      },
    ],
    specifications: [
      {
        label: "Measurements",
        value: "Nitrogen, phosphorus and potassium",
      },
      {
        label: "Communication",
        value: "RS485 Modbus RTU",
        note: "Reference-listed; verify the model, register map and electrical interface.",
      },
      {
        label: "Controller integrations",
        value: "PLC, Arduino and ESP32 are listed as integration examples",
        note: "Compatibility depends on electrical levels, software, protocol configuration and the selected sensor.",
      },
      {
        label: "Gateway and cloud",
        value: "Possible where supported by the selected IoT system",
        note: "Confirm gateway compatibility, network access and data platform requirements.",
      },
      {
        label: "Ranges and accuracy",
        value: "Not specified here",
        note: "Request and verify model-specific documentation before making agronomic decisions.",
      },
    ],
    applications: [
      "Soil nutrient observation",
      "Precision agriculture",
      "Fertiliser planning support",
      "Greenhouses and field trials",
      "Connected soil-monitoring systems",
    ],
    relatedSlugs: ["7-in-1-soil-sensor", "soil-moisture-sensor", "soil-ph-sensor"],
    verificationNotes: [
      "NPK measurement method, ranges, units, accuracy, calibration, communication and cloud support require model-specific confirmation.",
    ],
    faqs: sharedProductFaqs,
  },
  {
    slug: "soil-ph-sensor",
    name: "Soil pH Sensor",
    category: "SOIL CHEMISTRY MONITORING",
    description:
      "A soil-acidity monitoring concept for handheld checks or connected field observation.",
    overview: [
      "Soil pH readings help describe soil acidity or alkalinity for crop and soil-management review. The reference material describes handheld and standalone variants alongside RS485 Modbus RTU integration.",
      "The range and resolution below are published reference values, not verified RUVEXON hardware specifications. Probe maintenance, calibration, soil contact and model suitability should be checked before interpreting readings.",
    ],
    icon: "flask-conical",
    metaTitle: "Soil pH Sensor | Connected Soil Monitoring | RUVEXON",
    metaDescription:
      "Review soil acidity and alkalinity monitoring, handheld and IoT variants, published reference range, Modbus RTU and IP68 verification notes.",
    capabilities: [
      {
        title: "Acidity and alkalinity monitoring",
        description:
          "Use pH observations to understand soil reaction as one input to agronomic assessment.",
      },
      {
        title: "Handheld or connected variants",
        description:
          "Choose an operator-led spot-check workflow or assess a standalone IoT configuration for ongoing observations.",
      },
      {
        title: "Modbus RTU integration",
        description:
          "RS485 Modbus RTU is described in source material; validate the exact interface and register map.",
      },
      {
        title: "Gateway and logger compatibility",
        description:
          "Connect to a suitable gateway or data logger after confirming the selected model and system interface.",
      },
    ],
    measurements: ["Soil pH (acidity or alkalinity)"],
    variants: [
      {
        name: "Handheld variant",
        description:
          "For field spot checks with operator-led readings; confirm the display, calibration process and probe care.",
      },
      {
        name: "Standalone IoT variant",
        description:
          "For connected monitoring where the sensor, gateway, network and logging platform support the intended workflow.",
      },
    ],
    specifications: [
      {
        label: "Published reference range",
        value: "3.0–9.0 pH",
        note: "Source-published; verify the exact offered RUVEXON model.",
      },
      {
        label: "Published reference resolution",
        value: "0.01 pH",
        note: "Source-published; verify against the model datasheet and calibration requirements.",
      },
      {
        label: "Communication",
        value: "RS485 Modbus RTU",
        note: "Reference-listed; confirm interface, wiring and register map.",
      },
      {
        label: "Ingress protection",
        value: "IP68",
        note: "Published in the reference material; verify the exact RUVEXON hardware configuration.",
      },
      {
        label: "Gateway and data logger",
        value: "Integration concept",
        note: "Confirm compatibility and data handling for the selected gateway or logger.",
      },
    ],
    fieldGuidance: [
      {
        title: "Calibration and maintenance",
        description:
          "Follow the selected probe's documented calibration, cleaning and storage procedure; do not assume one procedure applies to every model.",
      },
      {
        title: "Representative sampling",
        description:
          "Use a sampling depth and locations appropriate to the crop and management question, and interpret readings alongside soil and field context.",
      },
    ],
    applications: [
      "Soil acidity and alkalinity review",
      "Crop and field monitoring",
      "Greenhouses and nurseries",
      "Soil-management research",
    ],
    relatedSlugs: ["7-in-1-soil-sensor", "soil-npk-sensor", "soil-moisture-sensor"],
    verificationNotes: [
      "Range, resolution and IP68 are published reference values. Verify the exact RUVEXON model, calibration, maintenance and installation requirements.",
    ],
    faqs: sharedProductFaqs,
  },
];

export function getSmartAgricultureProduct(slug: string) {
  return smartAgricultureProducts.find((product) => product.slug === slug);
}
