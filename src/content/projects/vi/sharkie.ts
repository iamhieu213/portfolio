import videoSharkie from "../../../assets/videos/sharkie.mp4";

import sharkie0 from "../../../assets/images/projects/sharkie/sharkie-0.webp";
import sharkie1 from "../../../assets/images/projects/sharkie/sharkie-1.webp";
import sharkie2 from "../../../assets/images/projects/sharkie/sharkie-2.webp";
import sharkie3 from "../../../assets/images/projects/sharkie/sharkie-3.webp";
import sharkie4 from "../../../assets/images/projects/sharkie/sharkie-4.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Sharkie",
  theme: "light",
  tags: ["javascript", "html", "css"],
  live: "https://sharkie.david-hckh.com/",
  source: "https://github.com/davidhckh/sharkie-game",
  description:
    "Sharkie là một trò chơi phiêu lưu 2D dưới nước, được phát triển bằng Vanilla JavaScript và HTML5 Canvas.<br/><br/>Dự án dựa trên các nguyên tắc lập trình hướng đối tượng (OOP) và sử dụng các lớp tự định nghĩa cho nhân vật, kẻ thù và hệ thống trò chơi, kết hợp với các hiệu ứng chuyển động mượt mà, hệ thống chiến đấu và nền parallax nhiều lớp.",
  components: [
    {
      type: "media",
      props: {
        type: "video",
        src: videoSharkie,
        caption: "Lối chơi",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: sharkie0,
        alt: "Thiết kế nhân vật và bản đồ",
        caption: "Thiết kế nhân vật và bản đồ",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: sharkie1,
        alt: "Đấu Boss",
        caption: "Trận đấu Boss",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: sharkie2,
        alt: "Nhiệm vụ",
        caption: "Nhiệm vụ trò chơi",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: sharkie3,
        alt: "Màn hình chiến thắng",
        caption: "Màn hình chiến thắng",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: sharkie4,
        alt: "Màn hình thất bại",
        caption: "Màn hình thất bại",
      },
    },
  ],
} as const satisfies ProjectContent;
