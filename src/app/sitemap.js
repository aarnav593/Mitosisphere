import { SITE_URL } from "@/data/site";

export const dynamic = "force-static";

const paths = ["/", "/competitions/", "/resources/", "/archives/", "/team/", "/contact/", "/partners/"];

export default function sitemap() {
  return paths.map((path) => ({ url: new URL(path, SITE_URL).href }));
}
