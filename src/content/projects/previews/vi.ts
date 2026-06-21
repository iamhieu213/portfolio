import thumbnailClothesShop from "../../../assets/thumbnails/clothes-shop.webp";
import thumbnailApartment from "../../../assets/thumbnails/apartment-management.webp";
import thumbnailGarden from "../../../assets/thumbnails/smart-garden.webp";
import type { ProjectPreview } from "../../types";

export default [
  {
    title: "Clothes Shop",
    slug: "clothes-shop",
    thumbnail: thumbnailClothesShop,
    description: "Cửa hàng thời trang & mua sắm trực tuyến",
  },
  {
    title: "Quản lý Chung cư",
    slug: "apartment-management",
    thumbnail: thumbnailApartment,
    description: "Hệ thống quản lý căn hộ, cư dân, chi phí cho Admin",
  },
  {
    title: "Smart Garden",
    slug: "smart-garden",
    thumbnail: thumbnailGarden,
    description: "Hệ thống giám sát vườn thông minh ứng dụng IoT",
  },
] as const satisfies ProjectPreview[];
