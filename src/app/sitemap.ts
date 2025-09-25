import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://yashk.local";
  return [
    { url: `${base}/`, priority: 1, changeFrequency: "monthly" },
  ];
}

