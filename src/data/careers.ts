export type CareerProgram = {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const careerPrograms: CareerProgram[] = [
  {
    slug: "agri-iot-intern",
    title: "Agri IoT Intern",
    description: "Explore smart farming, sensor-based automation, precision agriculture and real-time field data collection.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=960&q=85",
    imageAlt: "Green agricultural fields illustrating smart farming and precision agriculture",
  },
  {
    slug: "iot-intern",
    title: "IoT Intern",
    description: "Learn about connected devices, real-time IoT systems, data communication and smart automation.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=960&q=85",
    imageAlt: "Close-up of an electronic circuit board representing connected IoT devices",
  },
  {
    slug: "ai-ml-intern",
    title: "AI/ML Intern",
    description: "Explore machine-learning models, AI-based solutions, natural language processing and predictive analytics.",
    image: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=960&q=85",
    imageAlt: "Digital operations screens representing artificial intelligence and data analysis",
  },
  {
    slug: "pcb-design-intern",
    title: "PCB Design Intern",
    description: "Discover PCB design, assembly and testing, with a focus on practical electronics applications.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=960&q=85",
    imageAlt: "Engineer working with technical equipment and electronics",
  },
  {
    slug: "azure-ai-fundamentals",
    title: "Azure AI Fundamentals",
    description: "Build familiarity with AI concepts, Azure AI services, NLP, computer vision and machine-learning fundamentals.",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=960&q=85",
    imageAlt: "Code displayed on a computer screen, representing cloud AI learning",
  },
  {
    slug: "security-compliance-identity-fundamentals",
    title: "Security, Compliance & Identity Fundamentals",
    description: "Explore security principles, identity management, compliance practices and regulatory standards.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=960&q=85",
    imageAlt: "Digital security imagery representing identity and compliance fundamentals",
  },
  {
    slug: "cloud-computing-on-azure",
    title: "Cloud Computing on Azure",
    description: "Learn cloud fundamentals across Azure services, infrastructure, security and compliance.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=960&q=85",
    imageAlt: "Digital globe illustrating cloud computing and connected infrastructure",
  },
];

export function getCareerProgram(slug: string) {
  return careerPrograms.find((program) => program.slug === slug);
}
