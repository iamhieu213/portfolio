export const social = [
  { url: "mailto:nguyenvanhieu21.3.2004@gmail.com", name: "mail" },
  { url: "https://github.com/iamhieu213", name: "github" },
  { url: "", name: "linkedin" },
  { url: "", name: "x" },
  //{ url: "https://www.instagram.com/hieunv/", name: "instagram" },
] as const satisfies { url: string; name: "mail" | "github" | "instagram" | "linkedin" | "x" }[];
