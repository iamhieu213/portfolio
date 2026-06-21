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
    "Clothes Shop là một ứng dụng thương mại điện tử mua sắm quần áo hiện đại.<br/><br/>Hệ thống được phát triển với Frontend sử dụng React mang lại trải nghiệm người dùng mượt mà, kết hợp với Backend Node.js, Sequelize ORM và Supabase (PostgreSQL) đảm bảo lưu trữ dữ liệu an toàn, xử lý đơn hàng và quản lý sản phẩm hiệu quả.",
  components: [
    {
      type: "media",
      props: {
        type: "video",
        src: videoClothesShop,
        caption: "Video giới thiệu lối chơi và chức năng chính",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img1,
        alt: "Giao diện Cửa hàng quần áo - Ảnh 1",
        caption: "Giao diện trang chủ và sản phẩm",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img2,
        alt: "Giao diện Cửa hàng quần áo - Ảnh 2",
        caption: "Chi tiết sản phẩm và lựa chọn kích cỡ",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img3,
        alt: "Giao diện Cửa hàng quần áo - Ảnh 3",
        caption: "Giỏ hàng và quá trình thanh toán",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img4,
        alt: "Giao diện Cửa hàng quần áo - Ảnh 4",
        caption: "Trang quản trị sản phẩm và đơn hàng",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img5,
        alt: "Giao diện Cửa hàng quần áo - Ảnh 5",
        caption: "Thống kê doanh thu và báo cáo bán hàng",
      },
    },
  ],
} as const satisfies ProjectContent;
