import { SITE_URL } from "@/lib/site";

export default function sitemap() {
  return ["", "/services", "/packages", "/contact"].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority: path ? 0.8 : 1,
  }));
}
