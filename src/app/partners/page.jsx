import PageHero from "@/components/PageHero";
import SmartLink from "@/components/SmartLink";
import { partners, links } from "@/data/site";
import { pageMetadata } from "@/data/metadata";

export const metadata = pageMetadata({
  title: "Partners",
  path: "/partners",
  description: "Organizations that help Mitosisphere reach more students.",
});

export default function Partners() {
  return (
    <>
      <PageHero title="Partners" lead="A special thank you to all of our partners, who have helped us reach a wider audience." />

      <section className="section-tight wrap grid-3">
        {partners.map((p) => (
          <SmartLink key={p.name} className="card card-link partner-card" href={p.href}>
            <img src={p.img} alt="" loading="lazy" />
            <strong>{p.name}</strong>
          </SmartLink>
        ))}
      </section>

      <section className="section cta wrap">
        <h2 className="section-title">Interested in partnering?</h2>
        <p className="lead">If your organization shares our mission, get in touch and let&apos;s talk.</p>
        <div className="actions">
          <a className="btn btn-primary" href={`mailto:${links.email}`}>{links.email}</a>
        </div>
      </section>
    </>
  );
}
