/** Renders one of the inline SVG illustrations from data/art.js. */
export default function Art({ svg, className = "art" }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: svg }} />;
}
