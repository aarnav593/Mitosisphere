import { SITE_URL } from "./site";

export const defaultDescription =
  "Mitosisphere creates USABO-style exams, Lamnhaj's Guide to USABO, monthly challenges, and mentorship for students preparing for biology olympiads.";

// Screenshot of the home page hero, shown when a link is shared.
const previewImage = { url: "/opengraph.png", width: 1200, height: 630, alt: "Mitosisphere: advanced biology made accessible" };

/** Title, description, canonical URL and social preview for one page. */
export function pageMetadata({ title, path, description = defaultDescription, fullTitle = `${title} | Mitosisphere` }) {
  const url = new URL(path === "/" ? "/" : `${path}/`, SITE_URL).href;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title: fullTitle, description, images: [previewImage] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [previewImage.url] },
  };
}
