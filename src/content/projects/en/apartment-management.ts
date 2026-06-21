const videoApartment = "https://youtu.be/RyVHFS5qUfo";
import img1 from "../../../assets/images/projects/apartment-management/dm-1.webp";
import img2 from "../../../assets/images/projects/apartment-management/dm-2.png";
import img3 from "../../../assets/images/projects/apartment-management/dm-3.png";
import img4 from "../../../assets/images/projects/apartment-management/dm-4.webp";
import img5 from "../../../assets/images/projects/apartment-management/dm-5.webp";
import img6 from "../../../assets/images/projects/apartment-management/dm-6.webp";
import img7 from "../../../assets/images/projects/apartment-management/dm-7.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Apartment Management",
  theme: "light",
  tags: ["react", "node", "mongodb"],
  videoBorder: true,
  live: "",
  source: "",
  description:
    "Apartment Management System is a specialized web application designed for administrators (Admin) to manage condominium operations.<br/><br/>Built with a React frontend, Node.js backend, and MongoDB database. The system provides core functionalities for admins to manage apartment details, resident records, parking permissions, and automate the monthly utility and service billing for each apartment unit.",
  components: [
    {
      type: "media",
      props: {
        type: "video",
        src: videoApartment,
        caption: "Introduction video demonstrating administration features",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img1,
        alt: "Overview Dashboard",
        caption: "Overview dashboard displaying overall apartment stats",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img2,
        alt: "Apartment Management",
        caption: "List of apartments and occupancy status",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img3,
        alt: "Resident Profiles",
        caption: "Detailed profiles of residents in each apartment",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img4,
        alt: "Vehicle Management",
        caption: "Manage registered vehicles (cars and motorcycles)",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img5,
        alt: "Billing & Fees",
        caption: "Manage monthly electricity, water, and management bills",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img6,
        alt: "Statistics & Reports",
        caption: "Visualized statistics of revenues and fee collection status",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img7,
        alt: "Admin Login Portal",
        caption: "Secure login portal designed for administrative accounts only",
      },
    },
  ],
} as const satisfies ProjectContent;
