import videoCubeWar from "../../../assets/videos/cubewar.mp4";

import cubewar0 from "../../../assets/images/projects/cubewar/cubewar-0.webp";
import cubewar1 from "../../../assets/images/projects/cubewar/cubewar-1.webp";
import cubewar2 from "../../../assets/images/projects/cubewar/cubewar-2.webp";
import cubewar3 from "../../../assets/images/projects/cubewar/cubewar-3.webp";
import cubewar4 from "../../../assets/images/projects/cubewar/cubewar-4.webp";
import cubewar5 from "../../../assets/images/projects/cubewar/cubewar-5.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "CubeWar",
  theme: "dark",
  tags: ["three", "node", "websockets", "redis"],
  videoBorder: false,
  live: "https://cubewar.io",
  description:
    "CubeWar là một trò chơi nhiều người chơi dựa trên trình duyệt, nơi người chơi điều khiển các khối lập phương trong các trận chiến chiến thuật tốc độ nhanh.<br/><br/>Tôi tự mình xây dựng toàn bộ hệ thống từ game engine, hệ thống dòng thời gian phía máy khách, đến kết nối thời gian thực và ghép trận dựa trên Redis để mang lại trải nghiệm mượt mà.",
  components: [
    {
      type: "media",
      props: {
        type: "video",
        src: videoCubeWar,
        caption: "Lối chơi",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: cubewar0,
        alt: "Hướng dẫn",
        caption: "Hướng dẫn chơi",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: cubewar1,
        alt: "Chủ đề bản đồ",
        caption: "Các chủ đề bản đồ",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: cubewar2,
        alt: "Xác thực",
        caption: "Xác thực & Đăng nhập",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: cubewar3,
        alt: "Thiết kế phản hồi",
        caption: "Thiết kế phản hồi (Responsive)",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: cubewar4,
        alt: "Nhiều chế độ chơi",
        caption: "Nhiều chế độ chơi đa dạng",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: cubewar5,
        alt: "Hệ thống tổ đội",
        caption: "Hệ thống tổ đội",
      },
    },
  ],
} as const satisfies ProjectContent;
