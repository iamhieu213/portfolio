import streakon0 from "../../../assets/images/projects/streakon/streakon-0.webp";
import streakon1 from "../../../assets/images/projects/streakon/streakon-1.webp";
import streakon2 from "../../../assets/images/projects/streakon/streakon-2.webp";
import streakon3 from "../../../assets/images/projects/streakon/streakon-3.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "StreakOn",
  theme: "dark",
  tags: ["next", "node", "postgresql", "redis"],
  videoBorder: false,
  live: "https://www.streakon.app",
  description:
    "StreakOn hỗ trợ các nhóm nhỏ duy trì thói quen hàng ngày thông qua các chuỗi (streaks) chung và các bước kiểm tra (check-ins) đơn giản.<br/><br/>Ứng dụng được xây dựng tập trung vào tính tương tác đơn giản, sử dụng trên di động tiện lợi và các tính năng mạng xã hội nhẹ nhàng – sử dụng các công nghệ Next.js, Node.js, PostgreSQL và Redis.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: streakon0,
        alt: "Chuỗi cá nhân và nhóm",
        caption: "Chuỗi thói quen cá nhân và nhóm",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: streakon1,
        alt: "Tiến trình chuỗi",
        caption: "Theo dõi tiến trình chuỗi",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: streakon2,
        alt: "Cổ vũ bạn bè",
        caption: "Tính năng cổ vũ bạn bè",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: streakon3,
        alt: "Luồng lời mời",
        caption: "Luồng lời mời tham gia",
      },
    },
  ],
} as const satisfies ProjectContent;
