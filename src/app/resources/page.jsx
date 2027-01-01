import Preview from "@/components/Preview";
import PageHero from "@/components/PageHero";
import SmartLink from "@/components/SmartLink";
import { programs, links } from "@/data/site";
import { pageMetadata } from "@/data/metadata";

export const metadata = pageMetadata({
  title: "Resources",
  path: "/resources",
  description: "Lamnhaj's Guide to USABO and free one-on-one mentorship from Mitosisphere.",
});

export default function Resources() {
  return (
    <>
      <PageHero
        title="Resources"
        lead="Resources designed to power your biology journey, from our own textbook to one-on-one mentorship."
      />

      <section className="section-tight wrap-narrow stack">
        {programs.filter((p) => p.resource).map((p, i) => (
          <article key={p.title} className="card resource">
            <Preview program={p} />
            <div>
              <h2>{p.title}</h2>
              <p>{p.long}</p>
              <SmartLink className={`btn ${i === 0 ? "btn-primary" : "btn-secondary"}`} href={p.href}>{p.cta}</SmartLink>
            </div>
          </article>
        ))}
      </section>

      <section className="section cta wrap">
        <h2 className="section-title">Not sure where to start?</h2>
        <p className="lead">Join the Discord. 700+ students and staff are happy to point you in the right direction.</p>
        <div className="actions">
          <SmartLink className="btn btn-primary" href={links.discord}>Join the Discord</SmartLink>
        </div>
      </section>
    </>
  );
}
