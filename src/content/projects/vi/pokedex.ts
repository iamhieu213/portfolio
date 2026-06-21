import videoPokedex from "../../../assets/videos/pokedex.mp4";

import pokedex0 from "../../../assets/images/projects/pokedex/pokedex-0.webp";
import pokedex1 from "../../../assets/images/projects/pokedex/pokedex-1.webp";
import pokedex2 from "../../../assets/images/projects/pokedex/pokedex-2.webp";
import pokedex3 from "../../../assets/images/projects/pokedex/pokedex-3.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Pokédex",
  theme: "light",
  tags: ["javascript", "html", "css"],
  live: "https://pokedex.david-hckh.com/",
  source: "https://github.com/davidhckh/pokedex",
  videoBorder: true,
  description:
    "Một trong những dự án web đầu tiên của tôi nhằm luyện tập các khái niệm phát triển web cốt lõi. Pokédex là dự án mã nguồn mở để các nhà phát triển khác có thể học hỏi theo cách tương tự như tôi đã làm.<br/><br/>Nó cũng tương tác với một API công cộng để tích lũy thêm kinh nghiệm với việc gọi dữ liệu bất đồng bộ.",
  components: [
    {
      type: "media",
      props: {
        type: "video",
        src: videoPokedex,
        caption: "Ứng dụng Pokédex",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: pokedex0,
        alt: "Giao diện mặc định",
        caption: "Giao diện mặc định",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: pokedex1,
        alt: "Chức năng tìm kiếm",
        caption: "Chức năng tìm kiếm",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: pokedex2,
        alt: "Thiết kế phản hồi",
        caption: "Thiết kế phản hồi (Responsive)",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: pokedex3,
        alt: "Lazy Loading",
        caption: "Tải chậm (Lazy Loading)",
      },
    },
  ],
} as const satisfies ProjectContent;
