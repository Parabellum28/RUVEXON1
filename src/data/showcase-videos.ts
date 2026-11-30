export type ShowcaseVideo = {
  /** File name inside /public/videos/showcase/ */
  file: string;
  title: string;
  category: string;
};

/**
 * Central registry for the homepage "RUVEXON in Action" video showcase.
 * Drop the supplied WebM files into public/videos/showcase/ using the
 * `file` names below. Cards whose file is missing are omitted automatically.
 */
export const showcaseVideos: ShowcaseVideo[] = [
  { file: "showcase-01.webm", title: "AI robotic arm & stimulator", category: "Drones" },
  { file: "showcase-02.webm", title: "Warehouse drone mapping", category: "Drones" },
  { file: "showcase-03.webm", title: "SIM Merged robot", category: "Robotics" },
  { file: "showcase-04.webm", title: "Object Detection & Tracking", category: "Robotics" },
  { file: "showcase-05.webm", title: "Navigation Analyst Mapping", category: "Automation" },
  { file: "showcase-06.webm", title: "Marker Slam", category: "AI & Vision" },
  { file: "showcase-07.webm", title: "Kitchen House Monitoring", category: "Smart Agriculture" },
  { file: "showcase-08.webm", title: "Grocery Store Mapping", category: "Robotics" },
  { file: "showcase-09.webm", title: "Autonomous Navigation", category: "Industrial IoT" },
  { file: "showcase-10.webm", title: "3D Measurement mapping", category: "Automation" },
  { file: "showcase-11.webm", title: "3D Construction mapping", category: "Drones" },
];

export const showcaseVideoSrc = (file: string) => `/images/videos/showcase/${file}`;
