import { homeHeroSlides, type HomeHeroSlide } from "@/data/home-hero";
import { homeServices } from "@/data/home-services";

export type AiIndustryStage = {
  title: string;
  description: string;
};

export type AiIndustryCapability = {
  title: string;
  description: string;
};

export type AiIndustryFaq = {
  question: string;
  answer: string;
};

export type AiIndustryPage = {
  slug: string;
  href: string;
  name: string;
  eyebrow: string;
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  heroImage: string;
  heroAlt: string;
  introTitle: string;
  intro: string[];
  capabilities: AiIndustryCapability[];
  workflow: AiIndustryStage[];
  technologies: string[];
  applications: string[];
  verificationNotes?: string[];
  relatedSlugs: string[];
  productSlugs?: string[];
  faqs: AiIndustryFaq[];
};

function getVisual(id: HomeHeroSlide["id"]) {
  const slide = homeHeroSlides.find((item) => item.id === id);
  if (!slide) {
    throw new Error(`AI & Industry 4.0 content is missing the ${id} hero visual`);
  }
  return { heroImage: slide.image, heroAlt: slide.imageAlt };
}

const laboratoryVisual = homeServices.find((service) => service.title === "Enterprise & Pharma IT");
if (!laboratoryVisual) {
  throw new Error("AI & Industry 4.0 content is missing the laboratory visual");
}
const factoryVisual = homeServices.find((service) => service.title === "Industry 4.0 & Smart Factory");
if (!factoryVisual) {
  throw new Error("AI & Industry 4.0 content is missing the factory visual");
}

export const aiIndustryHub = {
  eyebrow: "AI & INDUSTRY 4.0",
  title: "Connect industrial signals to intelligent action.",
  description:
    "Explore practical AI, vision and connected-factory concepts—from image analytics and custom software to edge-connected industrial systems.",
  heroImage: factoryVisual.image,
  heroAlt: factoryVisual.imageAlt,
  introTitle: "Engineering around the operation, not the trend.",
  intro:
    "RUVEXON brings software, sensing and applied AI together to help teams explore clearer production visibility, image-based inspection and connected industrial workflows. Each engagement starts with the operating context, available data and existing interfaces.",
  integrationSteps: [
    { title: "Capture", description: "Cameras, machines and sensors expose relevant images and operational signals." },
    { title: "Connect", description: "Edge devices and integration services move selected data between systems." },
    { title: "Interpret", description: "Analytics and model workflows turn inputs into reviewable events or measures." },
    { title: "Respond", description: "Dashboards, notifications or validated control interfaces route information to people and systems." },
  ] satisfies AiIndustryStage[],
  applications: [
    "Visual quality inspection",
    "Production counting and line visibility",
    "Machine condition monitoring",
    "Industrial process optimisation",
    "Vehicle access and traffic workflows",
    "Laboratory image-analysis workflows",
  ],
  faqs: [
    {
      question: "Can these systems work with existing plant equipment?",
      answer:
        "Potential integration depends on the equipment, interfaces, network and operating requirements. A technical discovery should confirm compatibility and scope before implementation.",
    },
    {
      question: "Does every use case need cloud connectivity?",
      answer:
        "Not necessarily. Some workflows may be designed around local or edge processing, while others may use on-premises or cloud services. Placement depends on latency, data handling and operational constraints.",
    },
    {
      question: "Are the hardware and model choices fixed?",
      answer:
        "No. Product pages describe reference concepts. Camera, compute, model, protocol and control choices need validation against the actual environment and workload.",
    },
  ] satisfies AiIndustryFaq[],
};

export const aiIndustryPages: AiIndustryPage[] = [
  {
    slug: "image-analytics",
    href: "/ai-industry-4-0/image-analytics",
    name: "Image Analytics",
    eyebrow: "VISUAL INTELLIGENCE",
    title: "Turn image streams into useful operational signals.",
    description:
      "Explore computer-vision workflows for inspection, counting, vehicle recognition and research imagery—with review and integration designed around the use case.",
    metaTitle: "Image Analytics & Computer Vision",
    metaDescription:
      "Explore RUVEXON image analytics concepts for industrial inspection, product counting, ANPR and laboratory imagery.",
    ...getVisual("computer-vision"),
    introTitle: "A visual workflow shaped around the scene.",
    intro: [
      "Image analytics combines camera capture, image preparation and computer-vision models to identify patterns or objects relevant to an operation. The model, camera position and review process depend on the scene and the quality of available data.",
      "Related RUVEXON concepts include vehicle detection and ANPR, production-line counting, AI defect detection and cell-plate image analysis. Each requires task-specific data, validation and an appropriate human review path.",
    ],
    capabilities: [
      { title: "Vehicle detection & ANPR", description: "Locate vehicles and plate regions in camera imagery, then connect recognition results to a defined review or access workflow." },
      { title: "Production counting", description: "Use object-detection concepts to estimate line counts from configured camera views and product rules." },
      { title: "Defect inspection", description: "Explore image-based classification or anomaly workflows for visible product features and inspection points." },
      { title: "Cell-plate imagery", description: "Support image annotation and analysis workflows for sample-size and morphology observations, subject to domain validation." },
    ],
    workflow: [
      { title: "Capture", description: "Define image sources, lighting, viewpoint and the operating conditions to be covered." },
      { title: "Prepare", description: "Organise representative images and annotations for the intended task and review process." },
      { title: "Infer", description: "Evaluate a task-specific computer-vision model against agreed examples and edge cases." },
      { title: "Integrate", description: "Route outputs to operator review, dashboards or downstream systems where appropriate." },
    ],
    technologies: ["Industrial cameras", "Image annotation", "Computer vision", "Edge inference", "Operator review", "Data integration"],
    applications: ["Manufacturing quality workflows", "Production-line counting", "Vehicle access and traffic", "Research and laboratory imagery"],
    relatedSlugs: ["ai-vision-camera-counter", "anpr-solutions", "ai-defect-detection", "cell-plate-analytics"],
    productSlugs: ["ai-vision-camera"],
    faqs: [
      { question: "What affects image analytics suitability?", answer: "Scene variation, image quality, lighting, camera placement, labels and acceptable error handling all affect suitability. These should be evaluated with representative data." },
      { question: "Can analysis run at the edge?", answer: "Edge placement is one possible architecture. It depends on model size, compute capacity, response needs and the site's network and maintenance constraints." },
      { question: "Does a model remove the need for human review?", answer: "No. Review and escalation rules should be designed for the consequence of a missed or incorrect result, especially in quality or access workflows." },
    ],
  },
  {
    slug: "industry-4-0",
    href: "/solutions/industry-4-0",
    name: "Industry 4.0 & Smart Manufacturing",
    eyebrow: "CONNECTED OPERATIONS",
    title: "Make production data more useful across the factory.",
    description:
      "Connect equipment, sensors and software through an Industry 4.0 architecture shaped around plant workflows, data and integration constraints.",
    metaTitle: "Industry 4.0 & Smart Manufacturing",
    metaDescription:
      "Explore RUVEXON Industry 4.0 concepts for IIoT integration, condition monitoring, machine vision and smart-factory workflows.",
    ...getVisual("industrial-iot"),
    introTitle: "Connect the shop floor with the information around it.",
    intro: [
      "Industry 4.0 brings operational technology and digital systems into a coordinated information flow. A practical design may include connected equipment, edge data collection, analytics and operator-facing workflows.",
      "RUVEXON's existing product concepts include an Industrial IoT gateway, vibration and temperature monitoring concepts, and an AI vision camera. Hardware interfaces and deployment requirements must be confirmed for each site.",
    ],
    capabilities: [
      { title: "Industrial IoT integration", description: "Assess machine, sensor and controller interfaces to shape a suitable data-collection and integration path." },
      { title: "Industrial IIoT Edge Gateway", description: "Evaluate an edge gateway for equipment data collection after confirming protocols, interfaces and deployment constraints." },
      { title: "Vibration & temperature monitoring", description: "The existing product catalogue describes vibration and temperature as separate sensor concepts; confirm whether a combined device is intended." },
      { title: "AI Vision Inspection Camera", description: "Assess camera-based inspection and counting workflows against image conditions, model needs and operator review." },
      { title: "Predictive maintenance", description: "Use available telemetry to investigate trends and alerting approaches; any predictive outcome needs representative data and validation." },
      { title: "Process optimisation", description: "Make production events and measures easier to review alongside operational goals and constraints." },
      { title: "Precision cobots", description: "Evaluate collaborative robotics tasks, workcell interfaces and safeguards for a specific operating context." },
      { title: "Custom automation", description: "Connect software, sensors and automation logic through an implementation scoped to the plant." },
    ],
    workflow: [
      { title: "Assets & signals", description: "Identify the relevant machines, sensors, controller signals and operational questions." },
      { title: "Edge collection", description: "Select a gateway or data-collection approach after checking interfaces and site constraints." },
      { title: "Integration", description: "Route contextualised data through suitable industrial protocols or application interfaces." },
      { title: "Insight & action", description: "Present trends, alerts or workflow actions for review and validation by the operating team." },
    ],
    technologies: ["Industrial IoT gateways", "MQTT", "OPC UA", "Modbus", "Edge computing", "Machine vision", "PLC interfaces"],
    applications: ["Discrete manufacturing", "Process operations", "Automotive and assembly", "Packaging and logistics", "Remote equipment monitoring"],
    verificationNotes: [
      "Protocol support, sensor ranges, gateway interfaces and controller write access are not specified here; confirm them against the selected equipment.",
      "Maintenance recommendations and any automated plant response require validation with operations and safety stakeholders.",
    ],
    relatedSlugs: ["ai-ml-services", "ai-vision-camera-counter", "ai-defect-detection", "custom-industry-software"],
    productSlugs: ["industrial-iiot-edge-gateway", "industrial-vibration-temperature-sensor", "ai-vision-camera"],
    faqs: [
      { question: "What does an Industry 4.0 project include?", answer: "Scope varies, but may cover equipment connectivity, edge data collection, system integration, monitoring interfaces and automation workflows." },
      { question: "Can predictive maintenance be specified before reviewing data?", answer: "No. Data availability, signal quality, operating history and failure definitions need to be reviewed before selecting a predictive approach." },
      { question: "Can cobots or PLCs be included?", answer: "They can be evaluated as part of a broader system design. Workcell safety, controller interfaces and site-specific validation must be established before deployment." },
    ],
  },
  {
    slug: "ai-ml-services",
    href: "/ai-industry-4-0/ai-ml-services",
    name: "AI/ML Services",
    eyebrow: "APPLIED AI & AUTOMATION",
    title: "Build AI workflows around your data and decisions.",
    description:
      "Explore AI chatbots, custom agents, language-model workflows and industrial machine-learning concepts with integration and governance considered from the start.",
    metaTitle: "AI/ML Services, Agents & Automation",
    metaDescription:
      "RUVEXON AI/ML service concepts include chatbots, custom agents, LLM workflows, system integration and industrial intelligence.",
    ...getVisual("engineering-services"),
    introTitle: "Useful AI starts with clear boundaries and inputs.",
    intro: [
      "AI/ML work can span conversational interfaces, task-oriented agents, language-model applications, computer vision and analysis of operational data. The right method depends on the task, available information and how people will review outputs.",
      "For industrial use, model workflows can be considered alongside edge placement, IoT integration, existing enterprise systems and resource-use information. Data access, privacy, security and human oversight should be part of the design.",
    ],
    capabilities: [
      { title: "AI chatbot solutions", description: "Plan conversational experiences for a defined knowledge base, audience and escalation path." },
      { title: "Custom AI agents", description: "Explore bounded agent workflows that call approved tools and require review for consequential actions." },
      { title: "Large language models", description: "Assess LLM options and retrieval or orchestration patterns against data handling, governance and hosting needs." },
      { title: "AI/ML automation", description: "Connect model outputs to human-reviewed task flows and existing business processes." },
      { title: "IoT & system integration", description: "Evaluate how model workflows can consume authorised telemetry and exchange information with existing systems." },
      { title: "Enterprise intelligence", description: "Turn selected operational or business information into searchable, reviewable insights." },
      { title: "Industrial AI", description: "Investigate computer vision, equipment-maintenance signals and resource-optimisation questions with suitable data." },
    ],
    workflow: [
      { title: "Frame the use case", description: "Define the user, decision, constraints and acceptable failure handling." },
      { title: "Assess data & access", description: "Review data quality, permissions, retention and deployment constraints." },
      { title: "Prototype & evaluate", description: "Test a suitable model or workflow on representative examples with human review." },
      { title: "Integrate & monitor", description: "Connect the validated workflow and plan for monitoring, updates and escalation." },
    ],
    technologies: ["Machine learning", "LLM orchestration", "Computer vision", "Data pipelines", "IoT integration", "Human-in-the-loop review"],
    applications: ["Knowledge assistance", "Document and workflow support", "Visual inspection", "Equipment telemetry analysis", "Resource-use exploration"],
    verificationNotes: [
      "No model accuracy, response-time, cost-savings or deployment-time guarantees are implied.",
      "Private hosting, data-retention controls and system permissions depend on the selected architecture and require security review.",
    ],
    relatedSlugs: ["image-analytics", "industry-4-0", "custom-industry-software"],
    faqs: [
      { question: "Can an AI agent take actions in business systems?", answer: "Potential tool access should be explicitly scoped, permissioned and tested. Human approval is appropriate for consequential actions." },
      { question: "Can an LLM use internal information?", answer: "A retrieval or integration pattern may be evaluated, subject to data permissions, privacy, security and hosting requirements." },
      { question: "How is an industrial AI use case validated?", answer: "Agree on representative data, review criteria, failure handling and operating constraints before deciding whether a model is suitable." },
    ],
  },
  {
    slug: "custom-industry-software",
    href: "/ai-industry-4-0/custom-industry-software",
    name: "Custom Industry Software",
    eyebrow: "DIGITAL WORKFLOWS",
    title: "Shape software around the work your teams actually do.",
    description:
      "Explore custom operational software for workflow tracking, task planning, resource routing, reporting, issue management and system notifications.",
    metaTitle: "Custom Industry Software & Workflow Systems",
    metaDescription:
      "Explore RUVEXON custom industry software concepts for workflow tracking, access control, MIS analytics, resource routing and notifications.",
    ...getVisual("engineering-services"),
    introTitle: "Make complex operational work easier to follow.",
    intro: [
      "Custom industry software can bring process steps, records, people and system integrations into a workflow designed for a particular operation. Requirements should be mapped with users before data structures and access controls are selected.",
      "Information security is an implementation concern, not a blanket product claim. Encryption, transport security, permissions, retention and audit needs should be specified and reviewed for the deployment.",
    ],
    capabilities: [
      { title: "Workflow & pipeline tracking", description: "Represent work stages, ownership, status and exceptions in a process view agreed with users." },
      { title: "SSL & data encryption", description: "Define transport and data-at-rest protection requirements with the hosting and security architecture." },
      { title: "Role-based access & security", description: "Map roles and permissions to the intended users, records and actions." },
      { title: "Activity & task planning", description: "Organise activities, due dates, assignments and follow-up around operational routines." },
      { title: "Resource routing", description: "Route eligible work items to people or services using rules confirmed by the process owner." },
      { title: "MIS analytics", description: "Provide reports from defined data and measures, with their meaning validated by stakeholders." },
      { title: "Issue tracking", description: "Record issues, status changes, ownership and resolution information." },
      { title: "Automated notifications", description: "Send configured reminders or event messages through approved channels." },
    ],
    workflow: [
      { title: "Map the process", description: "Document roles, inputs, stages, exceptions and current systems." },
      { title: "Design controls", description: "Agree on permissions, audit needs, data handling and notification rules." },
      { title: "Build & integrate", description: "Implement the software and connect only the interfaces required for the workflow." },
      { title: "Review & refine", description: "Test with users, check access boundaries and update the workflow based on feedback." },
    ],
    technologies: ["Workflow applications", "Role-based access", "System APIs", "MIS reporting", "Notification services", "Security review"],
    applications: ["Operational approvals", "Production and task tracking", "Maintenance workflows", "Issue and service management", "Cross-system reporting"],
    verificationNotes: [
      "Encryption algorithms, key management, hosting controls and security certifications are not specified; confirm them during solution design.",
    ],
    relatedSlugs: ["ai-ml-services", "industry-4-0"],
    faqs: [
      { question: "Can workflows match different teams?", answer: "Workflow stages and permissions can be designed from team requirements, then tested with representative users before release." },
      { question: "Does this page claim a specific security certification?", answer: "No. Security controls and any certification requirements must be identified, implemented and independently verified for the actual deployment." },
      { question: "Can an existing system be integrated?", answer: "Integration feasibility depends on the system's supported interfaces, access policies and data model." },
    ],
  },
  {
    slug: "ai-vision-camera-counter",
    href: "/ai-industry-4-0/ai-vision-camera-counter",
    name: "AI Vision Camera Counter",
    eyebrow: "PRODUCTION VISIBILITY",
    title: "Explore camera-based counting for production workflows.",
    description:
      "A reference workflow for capturing line imagery, evaluating objects at the edge and routing count events to dashboards and planning tools.",
    metaTitle: "AI Vision Camera Counter for Production Lines",
    metaDescription:
      "Explore an industrial camera-counter concept using edge processing, object detection, MQTT events, SQL logging and production dashboards.",
    ...getVisual("industrial-iot"),
    introTitle: "A camera-to-dashboard concept for line-side counts.",
    intro: [
      "An AI vision counter can be designed to observe a defined production zone and estimate counts from camera frames. Product overlap, speed variation, lighting, packaging changes and re-entry rules need representative testing.",
      "The reference architecture below includes industrial camera capture, Raspberry Pi edge processing, YOLO object detection, MQTT communication, SQL logging and production dashboards. These are source-informed options—not confirmed RUVEXON hardware specifications or a guaranteed bill of materials.",
    ],
    capabilities: [
      { title: "Industrial camera capture", description: "Define camera position, image area, lighting and capture conditions for the product and line." },
      { title: "Raspberry Pi edge processing", description: "Evaluate Raspberry Pi as a possible edge platform after profiling the selected model and workload." },
      { title: "YOLO object detection", description: "Consider a YOLO-family detector for object localisation, subject to data, model and licensing review." },
      { title: "MQTT event exchange", description: "Publish selected count events through a broker whose topics, access and availability are defined for the site." },
      { title: "SQL logging", description: "Store timestamped events in a schema designed around batches, shifts and reporting needs." },
      { title: "Dashboards & planning", description: "Present live line observations for production review and planning; reconcile them with authoritative records." },
    ],
    workflow: [
      { title: "Camera capture", description: "Acquire images from an industrial camera over the agreed production zone." },
      { title: "Edge inference", description: "Process selected frames locally and apply the configured object-detection workflow." },
      { title: "MQTT telemetry", description: "Publish structured count events to the chosen broker and downstream consumers." },
      { title: "SQL event logging", description: "Record timestamps, line or batch identifiers and approved count fields." },
      { title: "Live production dashboard", description: "Expose selected measures to operators with clear data freshness and exception context." },
      { title: "Planning review", description: "Compare observed counts with production plans using agreed rules and human review." },
    ],
    technologies: ["Industrial cameras", "Raspberry Pi (reference option)", "YOLO (model family)", "MQTT", "SQL database", "Production dashboards"],
    applications: ["Conveyor counting", "Packaging and assembly", "Shift visibility", "Production planning support"],
    verificationNotes: [
      "Validate the camera, Raspberry Pi model, compute headroom, model version, MQTT security, SQL schema and dashboard interfaces before selecting an implementation.",
      "Count quality depends on the scene, training data and counting rules; no accuracy or throughput guarantee is implied.",
    ],
    relatedSlugs: ["image-analytics", "industry-4-0", "ai-defect-detection"],
    productSlugs: ["ai-vision-camera"],
    faqs: [
      { question: "Can the counter work without cloud connectivity?", answer: "Local processing is a possible design. Data storage, monitoring and integration behavior during network outages must still be defined." },
      { question: "Is Raspberry Pi the confirmed hardware?", answer: "No. It is included as a source-informed reference option. Compute needs and environmental suitability must be checked against the selected model and installation." },
      { question: "Can line counts drive production plans automatically?", answer: "Count events can inform planning workflows, but reconciliation rules and any automated scheduling action need validation with the production team." },
    ],
  },
  {
    slug: "anpr-solutions",
    href: "/ai-industry-4-0/anpr-solutions",
    name: "ANPR Solutions",
    eyebrow: "VEHICLE & PLATE WORKFLOWS",
    title: "Connect vehicle imagery to a controlled recognition workflow.",
    description:
      "Explore vehicle detection, plate localisation, OCR and database matching for traffic, parking, tolling and access-control contexts.",
    metaTitle: "ANPR & Number Plate Recognition Solutions",
    metaDescription:
      "Explore RUVEXON ANPR concepts for vehicle detection, plate localisation, OCR, edge processing and access workflows.",
    ...getVisual("computer-vision"),
    introTitle: "From vehicle detection to a reviewable event.",
    intro: [
      "An automatic number plate recognition workflow typically combines vehicle detection, plate-region localisation, optical character recognition and an application-specific decision or record.",
      "Camera placement, lighting, plate formats, edge resources, database rules and response actions must be validated for the intended location. Privacy, retention and lawful-use requirements also depend on jurisdiction and use case.",
    ],
    capabilities: [
      { title: "Vehicle detection", description: "Identify vehicle regions in configured camera views for downstream processing." },
      { title: "Number plate localisation", description: "Locate a plate region within a detected vehicle image." },
      { title: "OCR recognition", description: "Evaluate optical character recognition against the plate formats and image conditions in scope." },
      { title: "Database matching", description: "Compare recognition output to an authorised data source using explicit matching and review rules." },
      { title: "Edge processing", description: "Assess local inference to reduce dependence on sending raw frames to remote services." },
      { title: "Controlled response", description: "Route a reviewed result to a parking, tolling, traffic or access workflow where interfaces permit." },
    ],
    workflow: [
      { title: "Vehicle detection", description: "Find vehicle regions in the configured image stream." },
      { title: "Plate localisation", description: "Select and normalise a candidate plate region for recognition." },
      { title: "OCR recognition", description: "Produce candidate characters with confidence and review handling defined by the solution." },
      { title: "Database matching", description: "Compare the candidate to an authorised source and apply explicit match rules." },
      { title: "Edge event & response", description: "Log or route the event to an approved access, traffic, parking or tolling system." },
    ],
    technologies: ["Vision cameras", "Vehicle detection", "Plate localisation", "OCR", "Edge inference", "Database integration"],
    applications: ["Smart-city traffic workflows", "Parking entry and management", "Tolling concepts", "Automated access control"],
    verificationNotes: [
      "Recognition performance, legal basis, privacy controls, plate formats and access-control interfaces must be validated for the specific deployment.",
    ],
    relatedSlugs: ["image-analytics", "ai-vision-camera-counter", "ai-defect-detection"],
    productSlugs: ["ai-vision-camera"],
    faqs: [
      { question: "Can ANPR trigger a gate or barrier?", answer: "A system can be assessed for integration with a gate or barrier interface, but the control pathway and safety interlocks must be validated with the equipment owner." },
      { question: "Can ANPR work in low light or changing weather?", answer: "Image conditions affect recognition. Camera, illumination and edge-case performance need testing at the intended site." },
      { question: "What data should be retained?", answer: "Retention and access policies should be set by the system owner in accordance with applicable law, purpose and security requirements." },
    ],
  },
  {
    slug: "ai-defect-detection",
    href: "/ai-industry-4-0/ai-defect-detection",
    name: "AI Defect Detection",
    eyebrow: "QUALITY & SAFETY OBSERVATION",
    title: "Explore vision workflows for defects and operational anomalies.",
    description:
      "A reference approach combining optical capture, model inference, event alerts, records and operator review for industrial inspection.",
    metaTitle: "AI Defect Detection for Industrial Inspection",
    metaDescription:
      "Explore a RUVEXON AI defect-detection concept covering optical capture, neural inference, MQTT alerts, logging, dashboards and PLC integration.",
    ...getVisual("computer-vision"),
    introTitle: "Make inspection signals easier to review and route.",
    intro: [
      "Computer-vision inspection can be explored where product appearance or an observable zone provides useful evidence for a defined inspection task. High-resolution capture, lighting, model training and acceptable defect classes depend on the product and process.",
      "A reference pipeline can route candidate anomalies to an MQTT event, a database record and a supervisory dashboard. PLC-based rejection or plant response must be engineered and safety-validated for the actual line.",
    ],
    capabilities: [
      { title: "High-resolution optical capture", description: "Select camera, lens, lighting and capture timing to expose the features relevant to inspection." },
      { title: "Neural-network inference", description: "Evaluate a task-specific classifier or detector using representative acceptable and defect examples." },
      { title: "MQTT alerts", description: "Publish inspection events with defined schema, access controls and failure handling." },
      { title: "Defect database logging", description: "Store reviewable records and approved image references according to retention rules." },
      { title: "Safety monitoring dashboards", description: "Present inspection events and review status to authorised users." },
      { title: "PLC response", description: "Assess a controller interface for rejection or plant response only after interlocks and safety requirements are established." },
    ],
    workflow: [
      { title: "Optical capture", description: "Acquire images under the agreed line conditions and inspection timing." },
      { title: "Neural inference", description: "Evaluate frames against a task-specific model and configured decision criteria." },
      { title: "MQTT alert", description: "Publish a structured event for the relevant inspection result." },
      { title: "Database record", description: "Log the event, timestamp and approved supporting image or metadata." },
      { title: "Safety dashboard", description: "Show operators the event, line context and review state." },
      { title: "Validated plant response", description: "Connect to PLC actions only after plant-specific control and safety validation." },
    ],
    technologies: ["Industrial vision cameras", "Optical lighting", "Neural inference", "MQTT", "SQL logging", "Dashboards", "PLC interfaces"],
    applications: ["Assembly inspection", "Packaging quality", "Surface and component review", "Restricted-zone observation"],
    verificationNotes: [
      "Lighting, camera resolution, model performance, defect definitions and acceptable false-event handling require validation on representative samples.",
      "PLC outputs or safety-related actions must not be enabled without site-specific risk assessment, interlocks and approval.",
    ],
    relatedSlugs: ["image-analytics", "industry-4-0", "ai-vision-camera-counter"],
    productSlugs: ["ai-vision-camera"],
    faqs: [
      { question: "Can a vision model inspect every defect type?", answer: "No single model should be assumed to cover all defect types. Classes, examples and edge cases need to be defined and evaluated for each inspection task." },
      { question: "Can the system reject a product automatically?", answer: "A PLC response can be explored, but any automated rejection must be integrated and tested with the line's control and safety requirements." },
      { question: "What happens when the model is uncertain?", answer: "The workflow should define a safe fallback, such as operator review, re-capture or a non-automated hold, based on the process." },
    ],
  },
  {
    slug: "cell-plate-analytics",
    href: "/ai-industry-4-0/cell-plate-analytics",
    name: "Cell Plate Analytics",
    eyebrow: "LABORATORY IMAGE ANALYSIS",
    title: "Structure microscopy imagery for review and measurement.",
    description:
      "Explore a computer-vision workflow for biological cell-plate imagery, annotation, sample-size and morphology observations, and reporting.",
    metaTitle: "Cell Plate Analytics & Laboratory Image Analysis",
    metaDescription:
      "Explore a cell-plate analytics concept using CNN annotation, YOLO processing, sample-size observations and animal-growth reporting workflows.",
    heroImage: laboratoryVisual.image,
    heroAlt: laboratoryVisual.imageAlt,
    introTitle: "Bring image analysis into a traceable laboratory workflow.",
    intro: [
      "Cell-plate analytics can combine image ingestion, CNN-assisted annotation, object-detection processing and reports for defined sample measurements. Laboratory specialists should define the visual criteria, sample handling and validation method.",
      "The referenced material describes 15- and 45-cell layouts. The requested 13-cell layout was not confirmed in that source and should not be treated as supported until verified. Any sample-size, morphological-density or animal-growth interpretation requires domain review and validated data.",
    ],
    capabilities: [
      { title: "Biological sample imagery", description: "Organise plate images with relevant sample, capture and review context." },
      { title: "CNN annotation", description: "Explore assisted image annotation to identify candidate cell regions for specialist review." },
      { title: "YOLO processing", description: "Assess object-detection workflows for the chosen images, labels and analysis task." },
      { title: "Sample-size observations", description: "Record image-derived size measures with agreed methods and expert validation." },
      { title: "Morphological-density analysis", description: "Explore density and morphology indicators as research observations, not clinical conclusions." },
      { title: "Telemetry & reporting", description: "Link validated observations to animal-growth tracking and reporting workflows where appropriate." },
    ],
    workflow: [
      { title: "Image intake", description: "Capture or upload sample imagery with the required identifiers and metadata." },
      { title: "CNN annotation", description: "Generate candidate annotations for specialist review and correction." },
      { title: "YOLO analysis", description: "Process the selected plate layout and image regions using validated model settings." },
      { title: "Measure & report", description: "Present sample-size or morphology observations with context, provenance and review status." },
    ],
    technologies: ["Microscopy imagery", "CNN-assisted annotation", "YOLO object detection", "Sample metadata", "Review workflow", "Reporting"],
    applications: ["Laboratory image review", "Research sample measurement", "Animal-growth telemetry support", "Historical image reporting"],
    verificationNotes: [
      "The reference page lists 15- and 45-cell plate layouts; confirm whether 13-cell layouts are supported before publishing that as a capability.",
      "Cell measurements and animal-growth reporting require appropriate domain validation. This page does not describe a diagnostic or clinical decision system.",
    ],
    relatedSlugs: ["image-analytics", "ai-ml-services", "custom-industry-software"],
    faqs: [
      { question: "Which plate layouts are confirmed?", answer: "The reference material available for this page describes 15- and 45-cell layouts. The 13-cell format remains unverified and should be confirmed before being represented as supported." },
      { question: "Can the analysis provide biological or veterinary conclusions?", answer: "No such conclusion is implied. Image-derived measures and any interpretation need validation by qualified domain specialists." },
      { question: "Can reports connect with existing laboratory records?", answer: "That can be assessed during discovery, subject to the laboratory's identifiers, data model, permissions and supported interfaces." },
    ],
  },
];

export function getAiIndustryPage(slug: string) {
  return aiIndustryPages.find((page) => page.slug === slug);
}
