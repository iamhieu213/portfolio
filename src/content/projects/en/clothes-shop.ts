const videoClothesShop = "https://www.youtube.com/watch?v=mjaFAga8uZI";
import img1 from "../../../assets/images/projects/clothes-shop/clothes-shop1.webp";
import img2 from "../../../assets/images/projects/clothes-shop/clothes-shop2.webp";
import img3 from "../../../assets/images/projects/clothes-shop/clothes-shop3.webp";
import img4 from "../../../assets/images/projects/clothes-shop/clothes-shop4.webp";
import img5 from "../../../assets/images/projects/clothes-shop/clothes-shop5.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Clothes Shop",
  theme: "dark",
  tags: ["react", "node", "postgresql"],
  videoBorder: false,
  live: "https://clothes-shop-men.vercel.app",
  source: "",
  description:
    "Clothes Shop is a modern e-commerce application for clothing and apparel.<br/><br/>Built with a React frontend for a smooth and responsive user interface, combined with a Node.js backend, Sequelize ORM, and Supabase (PostgreSQL) for secure database storage, order processing, and efficient product management.",
  components: [
    {
      type: "media",
      props: {
        type: "video",
        src: videoClothesShop,
        caption: "Introduction video and main features demo",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img1,
        alt: "Clothes Shop Interface - Image 1",
        caption: "Homepage and product showcase",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img2,
        alt: "Clothes Shop Interface - Image 2",
        caption: "Product details and size options",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img3,
        alt: "Clothes Shop Interface - Image 3",
        caption: "Shopping cart and checkout process",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img4,
        alt: "Clothes Shop Interface - Image 4",
        caption: "Admin dashboard for products and orders",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img5,
        alt: "Clothes Shop Interface - Image 5",
        caption: "Sales statistics and reports",
      },
    },
  ],
} as const satisfies ProjectContent;
