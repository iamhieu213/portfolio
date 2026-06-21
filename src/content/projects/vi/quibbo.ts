import videoQuibbo from "../../../assets/videos/quibbo.mp4";

import quibbo0 from "../../../assets/images/projects/quibbo/quibbo-0.webp";
import quibbo1 from "../../../assets/images/projects/quibbo/quibbo-1.webp";
import quibbo2 from "../../../assets/images/projects/quibbo/quibbo-2.webp";
import quibbo3 from "../../../assets/images/projects/quibbo/quibbo-3.webp";
import quibbo4 from "../../../assets/images/projects/quibbo/quibbo-4.webp";
import quibbo5 from "../../../assets/images/projects/quibbo/quibbo-5.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Quibbo",
  theme: "light",
  tags: ["three", "node", "kubernetes", "redis", "postgresql"],
  videoBorder: true,
  description:
    "Quibbo là một nền tảng cho các trò chơi nhiều người chơi theo lượt, diễn ra nhanh chóng. Nó kết hợp hệ thống ghép trận, tùy chỉnh avatar 3D, và tích hợp tài khoản với bảng xếp hạng dựa trên điểm ELO.<br/><br/>Dự án bắt đầu như một thử nghiệm công nghệ và đã phát triển thành một hệ thống có khả năng mở rộng tốt để thử nghiệm các ý tưởng game mới.",
  components: [
    {
      type: "media",
      props: {
        type: "video",
        src: videoQuibbo,
        caption: "Giao diện người dùng",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: quibbo0,
        alt: "Tạo Avatar",
        caption: "Bộ tạo Avatar 3D",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: quibbo1,
        alt: "Cờ ca-ro nhiều người chơi",
        caption: "Cờ ca-ro (Tic-Tac-Toe) trực tuyến",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: quibbo2,
        alt: "Các trò chơi nhỏ đa dạng",
        caption: "Nhiều trò chơi nhỏ (Minigames) thú vị",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: quibbo3,
        alt: "Các biến thể Avatar",
        caption: "Các biến thể tùy chọn của Avatar",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: quibbo4,
        alt: "Thiết kế phản hồi",
        caption: "Thiết kế phản hồi (Responsive)",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: quibbo5,
        alt: "Giao diện tối (Dark mode)",
        caption: "Hỗ trợ chế độ tối (Dark mode)",
      },
    },
  ],
} as const satisfies ProjectContent;
