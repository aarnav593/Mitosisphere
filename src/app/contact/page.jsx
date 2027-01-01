import PageHero from "@/components/PageHero";
import { links } from "@/data/site";
import { pageMetadata } from "@/data/metadata";

export const metadata = pageMetadata({ title: "Contact", path: "/contact", description: "Get in touch with the Mitosisphere team." });

const channels = [
  ["General inquiries and partnerships", "For general questions, collaboration opportunities, or partnership requests, reach out to our main team.", links.email],
  ["Technical problems and other concerns", "For website issues, technical bugs, or any other concerns not covered above, contact our technical team.", links.techEmail],
];

export default function Contact() {
  return (
    <>
      <PageHero title="Contact" lead="Have a question or want to get in touch? Reach out to the right team below." />
      <section className="section-tight wrap grid-2">
        {channels.map(([title, body, email]) => (
          <a key={email} className="card card-link" href={`mailto:${email}`}>
            <h2>{title}</h2>
            <p>{body}</p>
            <span className="more">{email} →</span>
          </a>
        ))}
      </section>
    </>
  );
}
