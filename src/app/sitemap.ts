import type { MetadataRoute } from "next";

const BASE_URL = "https://zunooo.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/programs",
    "/programs/piano",
    "/programs/guitar",
    "/programs/drums",
    "/programs/keyboard",
    "/programs/carnatic-vocal",
    "/international-exams",
    "/teaching-methodology",
    "/course-fees",
    "/gallery",
    "/free-demo",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/programs/") ? 0.85 : 0.8,
  }));
}
