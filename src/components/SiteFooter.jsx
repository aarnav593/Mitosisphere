import Link from "next/link";
import { links } from "@/data/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer wrap">
      <span>© {new Date().getFullYear()} Mitosisphere. All rights reserved.</span>
      <div className="footer-links">
        <Link href="/partners">Partners</Link>
        <a href={links.instagram} target="_blank" rel="noopener">Instagram</a>
        <a href={links.discord} target="_blank" rel="noopener">Discord</a>
        <a href={`mailto:${links.email}`}>{links.email}</a>
      </div>
    </footer>
  );
}
