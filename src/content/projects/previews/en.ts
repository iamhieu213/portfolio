import thumbnailClothesShop from "../../../assets/thumbnails/clothes-shop.webp";
import thumbnailApartment from "../../../assets/thumbnails/apartment-management.webp";
import thumbnailGarden from "../../../assets/thumbnails/smart-garden.webp";
import type { ProjectPreview } from "../../types";

export default [
  {
    title: "Clothes Shop",
    slug: "clothes-shop",
    thumbnail: thumbnailClothesShop,
    description: "Online clothing store & e-commerce shopping platform",
  },
  {
    title: "Apartment Management",
    slug: "apartment-management",
    thumbnail: thumbnailApartment,
    description: "Condo management system for apartments, residents & billing",
  },
  {
    title: "Smart Garden",
    slug: "smart-garden",
    thumbnail: thumbnailGarden,
    description: "IoT-based automated plant care and monitoring system",
  },
] as const satisfies ProjectPreview[];
