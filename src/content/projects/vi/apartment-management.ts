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
  title: "Quản lý Chung cư",
  theme: "light",
  tags: ["react", "node", "mongodb"],
  videoBorder: true,
  live: "",
  source: "",
  description:
    "Hệ thống Quản lý Chung cư là giải pháp phần mềm dành cho người quản trị (Admin) để quản lý toàn diện các hoạt động trong tòa nhà.<br/><br/>Ứng dụng được phát triển với Frontend sử dụng React, Backend sử dụng Node.js kết hợp cơ sở dữ liệu MongoDB. Hệ thống cung cấp các chức năng chuyên biệt cho Admin bao gồm: quản lý danh sách căn hộ, hồ sơ cư dân, phương tiện xe cộ và theo dõi, tính toán chi phí dịch vụ hàng tháng của từng căn hộ.",
  components: [
    {
      type: "media",
      props: {
        type: "video",
        src: videoApartment,
        caption: "Video giới thiệu các tính năng quản lý của hệ thống",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img1,
        alt: "Giao diện Bảng điều khiển",
        caption: "Bảng điều khiển tổng quan các thông tin chung cư",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img2,
        alt: "Quản lý Căn hộ",
        caption: "Danh sách căn hộ và tình trạng sử dụng",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img3,
        alt: "Quản lý Cư dân",
        caption: "Thông tin chi tiết cư dân trong từng căn hộ",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img4,
        alt: "Quản lý Xe cộ",
        caption: "Kiểm soát danh sách xe máy, ô tô đăng ký tại chung cư",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img5,
        alt: "Quản lý Chi phí",
        caption: "Quản lý hóa đơn tiền điện, nước và dịch vụ hàng tháng",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img6,
        alt: "Thống kê & Báo cáo",
        caption: "Biểu đồ trực quan hóa doanh thu và các khoản thu phí",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img7,
        alt: "Giao diện đăng nhập Admin",
        caption: "Cổng đăng nhập an toàn dành riêng cho quản trị viên",
      },
    },
  ],
} as const satisfies ProjectContent;
