export type IoTSpecification = {
  label: string;
  value: string;
  note?: string;
};

export type IoTGatewayVariant = {
  name: string;
  purpose: string;
  details: string;
};

export type IoTProduct = {
  slug: string;
  name: string;
  category: string;
  positioning: string;
  description: string;
  overview: string[];
  icon: string;
  metaTitle: string;
  metaDescription: string;
  capabilities: { title: string; description: string }[];
  technologies: string[];
  applications: string[];
  specifications: IoTSpecification[];
  variants?: IoTGatewayVariant[];
  verificationNotes: string[];
  relatedSlugs: string[];
  relatedLinks?: { label: string; href: string }[];
};

export const iotHub = {
  name: "IoT Products",
  href: "/iot-products",
  title: "IoT Products – Connected Intelligence for Every Industry",
  description:
    "Explore connected gateways, environmental monitoring and industrial condition-monitoring concepts for systems that link field devices with operational data.",
  metaTitle: "IoT Products – Connected Intelligence for Every Industry",
  metaDescription:
    "Explore RUVEXON IoT product concepts for agriculture, environmental monitoring, cold storage, industrial connectivity and condition monitoring.",
  heroImage:
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=85",
  heroAlt: "Connected electronic components representing an industrial IoT system",
  introduction: [
    "Connected operations begin with a clear path between devices, networks and the people who use the information. RUVEXON's IoT catalogue brings together gateway and monitoring product concepts across agricultural, environmental and industrial settings.",
    "The products can form parts of a wider system that collects field signals, moves data through suitable connectivity, and presents it for review. Interfaces, variants, environmental conditions and cloud integrations should be confirmed for each intended configuration.",
  ],
  capabilities: [
    { title: "Connect field devices", description: "Bring compatible sensors, meters and controllers into a defined telemetry and control workflow." },
    { title: "Bridge industrial protocols", description: "Evaluate gateway paths for PLCs, legacy equipment and field instruments after checking their interfaces." },
    { title: "Monitor critical environments", description: "Review environmental and storage conditions using measurements supported by the selected device." },
    { title: "Observe asset condition", description: "Use vibration and temperature signals to inform condition-monitoring workflows and human review." },
    { title: "Buffer at the edge", description: "Plan for local data handling and store-and-forward behavior where supported by the chosen gateway." },
    { title: "Integrate with applications", description: "Connect suitable device data to dashboards, reporting and operational systems through verified interfaces." },
  ],
  layers: [
    {
      id: "devices",
      number: "01",
      title: "Device & Sensor Layer",
      summary: "Capture signals at the equipment or environment being monitored.",
      detail: "This layer represents the actual field instruments and monitored systems. Select measurements around the operational question; do not assume one device covers every listed signal.",
      items: ["Agricultural sensors", "Industrial vibration sensors", "Weather monitoring devices", "Deep-freezer monitoring systems"],
      products: ["Agricultural IoT Gateway", "Automatic Weather Station", "Deep Freezer IoT Device", "Industrial Vibration & Temperature Sensor"],
    },
    {
      id: "connectivity",
      number: "02",
      title: "Connectivity Layer",
      summary: "Move device data over interfaces supported by each product and variant.",
      detail: "Connectivity is product- and configuration-specific. Match the physical and network interfaces to site coverage, wiring, protocol and security requirements.",
      items: ["RS485 Modbus", "MQTT", "LoRaWAN", "Wi-Fi", "4G/LTE", "Ethernet"],
      products: ["Agricultural IoT Gateway", "Industrial IIoT Edge Gateway", "Industrial Vibration & Temperature Sensor"],
    },
    {
      id: "edge",
      number: "03",
      title: "Edge & Gateway Layer",
      summary: "Translate, buffer or process signals close to the connected equipment.",
      detail: "Gateways can provide protocol conversion, local data handling and selected edge rules. Confirm that the gateway, firmware, interfaces and intended control direction support the required behavior.",
      items: ["Agricultural IoT Gateway", "Industrial IIoT Edge Gateway", "Local data processing", "Protocol conversion", "Store-and-forward buffering"],
      products: ["Agricultural IoT Gateway", "Industrial IIoT Edge Gateway"],
    },
    {
      id: "applications",
      number: "04",
      title: "Cloud & Application Layer",
      summary: "Present the connected data for monitoring, analysis and response.",
      detail: "Application integrations depend on the selected product, network path and destination system. Treat cloud support and alert behavior as items to confirm during technical discovery.",
      items: ["AWS/Azure integration where supported", "Web dashboards", "Remote monitoring", "Analytics and reporting", "Alerts and notifications"],
      products: ["Agricultural IoT Gateway", "Industrial IIoT Edge Gateway", "Deep Freezer IoT Device"],
    },
  ],
  applications: [
    "Connected agricultural field devices",
    "Industrial equipment and legacy machinery",
    "Environmental and air-quality monitoring",
    "Ultra-low-temperature storage oversight",
    "Predictive-maintenance workflows",
    "Distributed assets and remote sites",
  ],
  integrationCapabilities: [
    { title: "Industrial protocol paths", description: "Modbus, CANopen, Ethernet/IP and OPC UA are relevant to selected industrial gateway configurations; validate the exact endpoints and direction of data flow." },
    { title: "Telemetry and messaging", description: "MQTT, cellular, LoRaWAN and Wi-Fi appear across different product families and variants. Confirm support for the specific device and topology." },
    { title: "Cloud and SCADA destinations", description: "AWS, Azure, private SCADA and dashboard integration are described for applicable systems; verify credentials, network policy and product compatibility." },
    { title: "Field device integration", description: "RS485 and Modbus can connect compatible instruments, while gateway selection and wiring depend on the site's devices and installation." },
  ],
  faqs: [
    { question: "Do all IoT products support the same protocols?", answer: "No. Interfaces and protocols vary by product and variant. The connection matrix should be checked against the exact device, firmware and destination system." },
    { question: "Can the gateways connect to cloud platforms?", answer: "Cloud and dashboard connectivity is described for selected products. Confirm the supported gateway variant, network access, protocol and target platform before specifying an integration." },
    { question: "Are the specifications on these pages confirmed RUVEXON configurations?", answer: "The listed technical values are reference specifications supplied for this catalogue. They require confirmation against the intended RUVEXON model and manufacturer documentation before procurement or deployment." },
    { question: "Can an IoT device control equipment as well as monitor it?", answer: "Some gateway and product workflows describe two-way communication or remote control. Control capability, permissions, safeguards and equipment compatibility must be confirmed for the chosen configuration." },
  ],
} as const;

export const iotProducts: IoTProduct[] = [
  {
    slug: "agricultural-iot-gateway",
    name: "Agricultural IoT Gateway",
    category: "AGRICULTURAL CONNECTIVITY",
    positioning: "Smart Farming Connectivity Hub",
    description: "A gateway concept for connecting agricultural field devices with data services and remote operating workflows.",
    overview: [
      "The Agricultural IoT Gateway is positioned as a connectivity hub between compatible field devices and an operator-facing application. Depending on the selected variant, it can support two-way data exchange, remote commands, local data handling and cloud or dashboard connections.",
      "HDMI support is described for local visualisation. Wi-Fi, cellular SIM, Ethernet, LoRaWAN and Modbus are referenced across the product family; they are not assumed to be present together in every unit.",
    ],
    icon: "router",
    metaTitle: "Agricultural IoT Gateway",
    metaDescription: "Explore the Agricultural IoT Gateway concept for field-device connectivity, local visualisation and variant-specific data communication.",
    capabilities: [
      { title: "Field-device connectivity", description: "Connect compatible agricultural sensors and controllers through interfaces supported by the selected gateway variant." },
      { title: "Two-way communication", description: "Support telemetry and remote-control workflows where device interfaces, permissions and the chosen configuration allow them." },
      { title: "Local data continuity", description: "Local storage and store-and-forward behavior can help manage interruptions where supported by the selected hardware and software." },
      { title: "Cloud and dashboard paths", description: "Route data toward a suitable dashboard or cloud service after validating connectivity, protocols and integration requirements." },
      { title: "Local visualisation", description: "HDMI support is described for local display use; confirm output, display requirements and variant availability." },
    ],
    technologies: ["LoRaWAN", "ESP-NOW", "Modbus RTU", "Wi-Fi", "Ethernet", "Cellular/SIM", "HDMI"],
    applications: ["Agricultural sensor networks", "Smart irrigation integrations", "Greenhouse device connectivity", "Field data collection"],
    specifications: [
      { label: "Communication", value: "LoRaWAN, ESP-NOW or Modbus gateway variants", note: "Different variants serve different field-device communication paths." },
      { label: "Upstream connectivity", value: "Ethernet, cellular/GSM or Wi-Fi are described across configurations", note: "Confirm the supported uplink options for the selected variant." },
      { label: "Local visualisation", value: "HDMI support is described", note: "Verify display compatibility and availability on the selected configuration." },
      { label: "Power supply", value: "Not specified here", note: "Reference source values require verification against an exact RUVEXON model; do not use them as an electrical rating." },
    ],
    variants: [
      { name: "LoRaWAN Gateway", purpose: "Long-range field-sensor communication", details: "Described for LoRaWAN edge sensors with an Ethernet, cellular/GSM or Wi-Fi uplink depending on configuration. Confirm the supported radio and uplink combination." },
      { name: "ESP-NOW Gateway", purpose: "Local wireless edge connectivity", details: "Described for low-latency ESP-NOW device links and onward data transmission. Confirm the supported endpoint devices and cloud uplink." },
      { name: "Modbus Gateway", purpose: "Serial and industrial field-device integration", details: "Described for Modbus-oriented sensor integration and dashboard connectivity. Verify supported Modbus modes, ports and data mapping." },
    ],
    verificationNotes: [
      "Variant names and communication roles are based on reference material. Confirm the exact model, radio, ports, storage behavior and control support before publishing a bill of materials.",
      "A source power-supply field lists options that are not verified RUVEXON electrical specifications.",
    ],
    relatedSlugs: ["industrial-iiot-edge-gateway", "automatic-weather-station"],
    relatedLinks: [{ label: "Smart Agriculture & Precision Farming", href: "/smart-agriculture" }],
  },
  {
    slug: "automatic-weather-station",
    name: "Automatic Weather Station",
    category: "ENVIRONMENTAL MONITORING",
    positioning: "Environmental & Climate Monitoring System",
    description: "An environmental monitoring concept for supported air-quality measurements and real-time wind-speed observation.",
    overview: [
      "The Automatic Weather Station is described as a connected environmental monitoring system for collecting selected air-quality signals and wind-speed data. The available measurements should be confirmed against the sensor configuration before the system is specified.",
      "Industrial communication references include Modbus RTU, TCP/IP, RS485 and Ethernet for integration with suitable control, monitoring or data systems.",
    ],
    icon: "cloud-sun",
    metaTitle: "Automatic Weather Station",
    metaDescription: "Review the Automatic Weather Station concept for specified air-quality gases, wind speed and industrial connectivity.",
    capabilities: [
      { title: "Air-quality measurements", description: "Reference parameters include SO₂, NO₂, NO₂–NOx, CO and O₃; verify the installed sensor set." },
      { title: "Wind-speed observation", description: "Real-time wind-speed measurement is described. Confirm the instrument range and configuration for the intended site." },
      { title: "Industrial integration", description: "Modbus RTU, TCP/IP, RS485 and Ethernet are listed as communication options; confirm the selected model's interface." },
      { title: "Environmental monitoring", description: "Use supported readings to inform environmental review and operational dashboards without assuming unlisted weather measurements." },
    ],
    technologies: ["Modbus RTU", "TCP/IP", "RS485", "Ethernet", "Air-quality sensing", "Wind-speed sensing"],
    applications: ["Urban air-quality monitoring", "Industrial emissions surveillance", "Marine and offshore monitoring", "Smart-city infrastructure", "Water-resource and watershed assessment"],
    specifications: [
      { label: "Air-quality parameters", value: "SO₂, NO₂, NO₂–NOx, CO and O₃", note: "Confirm installed sensors and measurement ranges for the selected unit." },
      { label: "Wind", value: "Real-time wind-speed measurement", note: "Other weather parameters are not specified here." },
      { label: "Interfaces", value: "Modbus RTU, TCP/IP, RS485 and Ethernet", note: "Verify the interfaces supported together by the selected configuration." },
      { label: "Ingress protection", value: "IP65/IP68, as applicable", note: "Confirm rating and enclosure details for the exact station and sensor assembly." },
    ],
    verificationNotes: [
      "Confirm gas-sensor models, ranges, calibration approach, wind-speed instrumentation and enclosure rating for the exact configuration.",
      "Rainfall, humidity, atmospheric pressure and other unspecified weather measurements are not represented as supported features.",
    ],
    relatedSlugs: ["deep-freezer-iot", "agricultural-iot-gateway"],
  },
  {
    slug: "deep-freezer-iot",
    name: "Deep Freezer IoT Device",
    category: "CONNECTED COLD STORAGE",
    positioning: "Ultra-Low Temperature Storage & IoT Monitoring",
    description: "An ultra-low-temperature storage concept with local temperature control, data export and remote monitoring workflows.",
    overview: [
      "The Deep Freezer IoT Device combines ultra-low-temperature preservation with digital control and connected monitoring for sensitive storage workflows. The reference material describes operation down to −80°C, with direct or cascade refrigeration options.",
      "A microprocessor-based PID controller, LED display, USB data export and remote data logging are described. Audit-oriented records can support review workflows, but no regulatory certification or compliance status is implied.",
    ],
    icon: "thermometer-snowflake",
    metaTitle: "Deep Freezer IoT Device",
    metaDescription: "Explore a connected deep-freezer concept for ultra-low-temperature storage, temperature logging and remote monitoring.",
    capabilities: [
      { title: "Ultra-low-temperature preservation", description: "Reference material describes storage down to −80°C; confirm the exact operating range for the selected model." },
      { title: "Digital temperature control", description: "A microprocessor-based PID controller and digital LED display are described for local setting and observation." },
      { title: "Data export and logging", description: "USB export and remote monitoring/data logging are described; verify the available file formats and interfaces." },
      { title: "Audit-oriented records", description: "Recorded data may support internal review workflows. This is not a claim of certification or regulatory compliance." },
      { title: "Refrigeration options", description: "Direct or cascade refrigeration and environment-friendly refrigerants are referenced; refrigerant type is not specified." },
    ],
    technologies: ["PID temperature control", "Digital LED display", "USB data export", "Remote monitoring", "Temperature data logging"],
    applications: ["Medical and clinical laboratories", "Vaccine and biological sample storage", "Food processing and cold storage", "Research institutions", "Scientific sample preservation"],
    specifications: [
      { label: "Temperature capability", value: "Down to −80°C (reference)", note: "Confirm setpoint range and operating conditions for the exact model." },
      { label: "Refrigeration", value: "Direct or cascade options described", note: "Specific configuration and refrigerant details require confirmation." },
      { label: "Controller and display", value: "Microprocessor-based PID controller; digital LED display", note: "Verify model-specific controls and display behavior." },
      { label: "Data handling", value: "USB export and remote monitoring/data logging described", note: "Confirm connectivity, retention and export formats." },
      { label: "Power-supply field", value: "Requires verification", note: "The source field is ambiguous and is not interpreted here as an electrical specification." },
    ],
    verificationNotes: [
      "Verify temperature range, refrigeration arrangement, refrigerant, alarm behavior, data retention and export interfaces against the manufacturer's exact model documentation.",
      "The source power-supply field is ambiguous; obtain a confirmed electrical datasheet before specifying voltage, frequency or power draw.",
    ],
    relatedSlugs: ["automatic-weather-station", "industrial-iiot-edge-gateway"],
  },
  {
    slug: "industrial-iiot-edge-gateway",
    name: "Industrial IIoT Edge Gateway",
    category: "INDUSTRIAL CONNECTIVITY",
    positioning: "Industry 4.0 Industrial Connectivity & Edge Computing",
    description: "An industrial gateway concept for connecting controllers and equipment to edge workflows, telemetry and selected enterprise systems.",
    overview: [
      "The Industrial IIoT Edge Gateway is separate from the Agricultural IoT Gateway. It is intended for integration paths involving PLCs, sensors, meters and legacy machinery, subject to the equipment's available interfaces.",
      "Reference capabilities include industrial protocols, MQTT/OPC UA communication, local buffering and edge rules. AWS, Azure or private SCADA destinations and optional wireless connections depend on the selected configuration and site network.",
    ],
    icon: "router",
    metaTitle: "Industrial IIoT Edge Gateway",
    metaDescription: "Explore industrial connectivity, protocol integration and edge-computing capabilities for the Industrial IIoT Edge Gateway.",
    capabilities: [
      { title: "Equipment integration", description: "Assess PLCs, sensors, meters and legacy machinery for suitable interfaces and data collection paths." },
      { title: "Industrial protocol support", description: "Reference protocols include Modbus RTU/TCP, CANopen and Ethernet/IP; verify licensed and enabled protocol support." },
      { title: "Telemetry and enterprise links", description: "OPC UA and MQTT communication is described for selected data paths, with AWS, Azure or private SCADA integration where supported." },
      { title: "Local buffering", description: "Store-and-forward behavior is described to help manage temporary network interruptions; confirm capacity and recovery behavior." },
      { title: "Edge rules and anomaly detection", description: "Local rules and anomaly detection are possible capability areas; validate available software, configuration and model behavior." },
      { title: "Optional network paths", description: "Dual Ethernet is specified, with optional 4G/LTE failover and Wi-Fi depending on the selected configuration." },
    ],
    technologies: ["Modbus RTU/TCP", "CANopen", "Ethernet/IP", "OPC UA", "MQTT", "AWS", "Azure", "SCADA"],
    applications: ["PLC and machine connectivity", "Legacy equipment data collection", "Plant telemetry", "Edge monitoring and rules", "Industrial dashboards"],
    specifications: [
      { label: "Processor", value: "ARM Cortex / Industrial SoC", note: "Reference specification; confirm exact processor." },
      { label: "Memory", value: "1 GB / 2 GB RAM", note: "Variant-dependent; confirm the selected configuration." },
      { label: "Storage", value: "8 GB / 16 GB eMMC", note: "Variant-dependent; confirm usable capacity and retention needs." },
      { label: "Ethernet", value: "Dual RJ45, up to 1 Gbps", note: "Confirm port speeds and supported network modes." },
      { label: "Power", value: "9–36 V DC", note: "Reference specification; confirm input range and protection requirements." },
      { label: "Operating temperature", value: "−20°C to +70°C", note: "Confirm derating and enclosure conditions." },
      { label: "Mounting", value: "35 mm DIN rail / wall mounting", note: "Confirm mounting hardware included with the selected model." },
      { label: "Enclosure", value: "IP30 / IP40 options", note: "Confirm rating and enclosure option for the exact SKU." },
    ],
    verificationNotes: [
      "All technical values are reference data and need confirmation against the exact RUVEXON SKU and current manufacturer documentation.",
      "Protocol licensing, cloud destinations, optional radio modules, edge software and control/write access are configuration-dependent.",
    ],
    relatedSlugs: ["industrial-vibration-temperature-sensor", "agricultural-iot-gateway", "deep-freezer-iot"],
  },
  {
    slug: "industrial-vibration-temperature-sensor",
    name: "Industrial Vibration & Temperature Sensor",
    category: "CONDITION MONITORING",
    positioning: "Predictive Maintenance & Industrial Condition Monitoring",
    description: "A condition-monitoring sensor concept for tri-axial vibration and surface-temperature signals from industrial assets.",
    overview: [
      "The Industrial Vibration & Temperature Sensor is described for capturing vibration across the X, Y and Z axes alongside surface temperature. Acceleration, velocity and displacement outputs can support an asset-monitoring workflow when interpreted against the machine, installation and operating context.",
      "Reference communication options include RS485 Modbus RTU and 4–20 mA, with optional wireless/BLE. Configurable edge thresholds can generate alerts; the selected output and alarm behavior require confirmation.",
    ],
    icon: "activity",
    metaTitle: "Industrial Vibration & Temperature Sensor",
    metaDescription: "Review tri-axial vibration and temperature monitoring capabilities and reference specifications for industrial assets.",
    capabilities: [
      { title: "Tri-axial vibration", description: "Observe vibration signals across X, Y and Z axes, with acceleration, velocity and displacement measures described." },
      { title: "Surface temperature", description: "Monitor equipment surface temperature alongside vibration signals for a broader condition view." },
      { title: "Threshold alerts", description: "Configurable edge thresholds can support alerting workflows; establish threshold logic with asset and operations data." },
      { title: "Industrial outputs", description: "RS485 Modbus RTU and 4–20 mA are described, with optional wireless/BLE communication. Confirm the exact interface set." },
      { title: "Rugged construction", description: "316L stainless-steel construction and IP68 protection are reference details requiring model-level verification." },
    ],
    technologies: ["Tri-axial vibration", "Surface temperature", "RS485 Modbus RTU", "4–20 mA", "Optional BLE/wireless"],
    applications: ["Motors", "Pumps", "Fans and blowers", "Gearboxes", "Compressors", "Industrial machine-tool spindles"],
    specifications: [
      { label: "Acceleration range", value: "±16 g / ±8 g selectable", note: "Reference values; confirm range setting and measurement bandwidth." },
      { label: "Temperature range", value: "−40°C to +125°C", note: "Confirm sensor and installation limits." },
      { label: "Temperature accuracy", value: "±0.5°C", note: "Reference value; confirm conditions and calibration." },
      { label: "Power", value: "12–24 V DC", note: "Reference value; confirm current draw and wiring." },
      { label: "Outputs", value: "RS485 Modbus RTU; 4–20 mA; optional wireless/BLE", note: "Interfaces may vary by model." },
      { label: "Construction and protection", value: "316L stainless steel; IP68", note: "Confirm materials, connector and rating for the exact configuration." },
      { label: "Mounting", value: '1/4"-28 UNF stud / magnetic base', note: "Confirm mounting option and fit for the asset surface." },
    ],
    verificationNotes: [
      "Published values are reference specifications and must be checked against the exact RUVEXON model, including range settings, outputs and mounting option.",
      "Measurement interpretation and predictive-maintenance outcomes depend on installation, asset baseline and validated operating data.",
    ],
    relatedSlugs: ["industrial-iiot-edge-gateway", "automatic-weather-station"],
  },
];

export function getIoTProduct(slug: string) {
  return iotProducts.find((product) => product.slug === slug);
}
