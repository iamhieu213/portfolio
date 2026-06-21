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
    "Smart Garden là dự án vườn thông minh ứng dụng công nghệ IoT (Internet of Things) để giám sát và tự động chăm sóc cây trồng.<br/><br/>Hệ thống nhúng được thiết kế sử dụng vi điều khiển ESP32 Dev Kit C V1, lập trình C++ trên Arduino IDE kết hợp các cảm biến độ ẩm đất, nhiệt độ và ánh sáng. Dữ liệu cảm biến được truyền liên tục và các thông báo cảnh báo được gửi theo thời gian thực (real-time) thông qua giao thức WebSockets. Phần mềm quản trị có Backend Node.js, Frontend React hiển thị trực quan thông số và cho phép điều khiển máy bơm, thiết bị từ xa; sử dụng Docker để chạy Redis hỗ trợ hiệu năng hệ thống.",
  components: [
    {
      type: "media",
      props: {
        type: "video",
        src: videoSmartGarden,
        caption: "Video trải nghiệm hệ thống IoT và giao diện giám sát vườn thông minh",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img1,
        alt: "Giao diện Bảng điều khiển vườn",
        caption: "Bảng điều khiển trực quan các thông số nhiệt độ, độ ẩm và ánh sáng thời gian thực",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img2,
        alt: "Giám sát Thiết bị",
        caption: "Trạng thái hoạt động của máy bơm và hệ thống đèn chiếu sáng tự động",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img3,
        alt: "Lịch sử cảm biến",
        caption: "Biểu đồ thống kê dữ liệu cảm biến theo thời gian",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img4,
        alt: "Thiết lập thông số",
        caption: "Giao diện thiết lập ngưỡng tự động tưới nước và chiếu sáng",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img5,
        alt: "Kết nối thiết bị",
        caption: "Quản lý danh sách các node cảm biến IoT kết nối thời gian thực qua WebSockets",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: img6,
        alt: "Phần cứng hệ thống nhúng",
        caption: "Mô hình phần cứng lắp đặt thực tế sử dụng ESP32 Dev Kit V1 và mạch rơ-le điều khiển",
      },
    },
  ],
} as const satisfies ProjectContent;
