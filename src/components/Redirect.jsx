// A static export has no server redirects, so old URLs redirect in the page.
export default function Redirect({ to }) {
  return (
    <section className="page-hero">
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <p>This page has moved. <a href={to}>Continue</a></p>
    </section>
  );
}
