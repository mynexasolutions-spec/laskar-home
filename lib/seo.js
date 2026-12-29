import { AREAS } from "./site";

const image = { url: "/opengraph-image", width: 1200, height: 630, alt: "Laskar Full Home Deep Cleaning" };

// Title, description, canonical and share preview for one page
export function pageMeta({ title, description, path }) {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "Laskar Full Home Deep Cleaning", locale: "en_IN", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export const KEYWORDS = [
  "home deep cleaning Hyderabad",
  ...AREAS.map((a) => `deep cleaning in ${a}`),
  "kitchen deep cleaning",
  "bathroom cleaning service",
  "sofa cleaning",
  "move in cleaning",
  "post construction cleaning",
];
