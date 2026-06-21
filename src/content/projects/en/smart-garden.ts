const videoSmartGarden = "https://www.youtube.com/watch?v=eGtCl5ABw74";
import img1 from "../../../assets/images/projects/smart-garden/sm-1.webp";
import img2 from "../../../assets/images/projects/smart-garden/sm-2.webp";
import img3 from "../../../assets/images/projects/smart-garden/sm-3.webp";
import img4 from "../../../assets/images/projects/smart-garden/sm-4.webp";
import img5 from "../../../assets/images/projects/smart-garden/sm-5.webp.png";
import img6 from "../../../assets/images/projects/smart-garden/sm-6.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Smart Garden",
  theme: "light",
  tags: ["react", "node", "cpp", "websockets", "redis"],
  videoBorder: true,
  live: "",
  source: "",
  description:
    "Smart Garden is an IoT (Internet of Things) project designed to monitor and automate plant care in real-time.<br/><br/>The embedded system utilizes the ESP32 Dev Kit V1 microcontroller, programmed in C++ using the Arduino IDE, and connected to soil moisture, temperature, and light sensors. Sensor measurements and warning notifications are transmitted in real-time using WebSockets. The admin dashboard consists of a React frontend and Node.js backend to visualize metrics and remotely control hardware relays; utilizing Docker to manage Redis for optimized application queuing and caching performance.",
  components: [
    {
      type: "media",
      props: {
        type: "video",
        src: videoSmartGarden,
        caption: "IoT system demonstration and Smart Garden monitoring dashboard",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img1,
        alt: "Dashboard Interface",
        caption: "Real-time dashboard displaying temperature, humidity, and light intensity",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img2,
        alt: "Device Controls",
        caption: "Operating status and remote switches for pumps and automated lights",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img3,
        alt: "Sensor History",
        caption: "Statistical charts showcasing sensor data trends over time",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img4,
        alt: "Automation Settings",
        caption: "Configure thresholds for automated watering and lighting schedules",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img5,
        alt: "Broker Connections",
        caption: "Monitor connected IoT sensor nodes via WebSockets",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img6,
        alt: "Embedded Hardware Model",
        caption: "Actual hardware setup using ESP32 Dev Kit V1 and relay modules",
      },
    },
  ],
} as const satisfies ProjectContent;
