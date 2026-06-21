import videoParticles from "../../../assets/videos/particles.mp4";

import particles0 from "../../../assets/images/projects/particles/particles-0.webp";
import particles1 from "../../../assets/images/projects/particles/particles-1.webp";
import particles2 from "../../../assets/images/projects/particles/particles-2.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "WebGL Particles",
  theme: "dark",
  tags: ["ogl", "javascript", "glsl"],
  live: "https://particles.david-hckh.com/",
  videoBorder: false,
  description:
    "Một dự án WebGL thực nghiệm sử dụng OGL.js để hoạt ảnh hóa các hạt (particles) bằng các công thức toán học và hàm tạo nhiễu (noise functions).<br/><br/>Các hạt chuyển động mượt mà giữa các hình dạng 3D khác nhau được chuyển đổi qua lại liên tục.",
  components: [
    {
      type: "media",
      props: {
        type: "video",
        src: videoParticles,
        caption: "Hệ thống hạt chuyển động",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: particles0,
        alt: "Hình nút thắt",
        caption: "Hình dáng nút thắt",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: particles1,
        alt: "Hình bánh Donut",
        caption: "Hình dáng Donut",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: particles2,
        alt: "Hình cầu",
        caption: "Hình dáng quả cầu",
      },
    },
  ],
} as const satisfies ProjectContent;
