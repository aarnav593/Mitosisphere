export default function PageHero({ title, lead }) {
  return (
    <section className="page-hero">
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </section>
  );
}
