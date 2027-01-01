import Link from "next/link";

/** Internal pages use next/link; off-site links and PDFs open in a new tab. */
export default function SmartLink({ href, children, ...props }) {
  if (href.startsWith("mailto:")) {
    return <a href={href} {...props}>{children}</a>;
  }
  if (/^https?:/.test(href) || href.endsWith(".pdf")) {
    return <a href={href} target="_blank" rel="noopener" {...props}>{children}</a>;
  }
  return <Link href={href} {...props}>{children}</Link>;
}
