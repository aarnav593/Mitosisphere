import Link from "next/link";
import Art from "@/components/Art";
import Preview from "@/components/Preview";
import SmartLink from "@/components/SmartLink";
import { links, programs, testimonials, partners } from "@/data/site";
import { questionArt } from "@/data/art";
import { pageMetadata } from "@/data/metadata";

export const metadata = pageMetadata({ title: "Advanced biology made accessible", path: "/", fullTitle: "Mitosisphere | Advanced biology made accessible" });

const questions = [
  ["organelle", "Which organelle is this?"],
  ["punnett", "What fraction of offspring are aa?"],
  ["mitosis", "Which stage of mitosis is shown?"],
  ["inhibition", "Which curve shows competitive inhibition?"],
  ["osmosis", "Where does water move in a hypotonic solution?"],
];

export default function Home() {
  return (
    <>
      <div className="hero-band">
        <section className="hero">
          <h1>Advanced biology made <span className="accent">accessible</span></h1>
          <p className="lead">Practice exams, a USABO guide and one-on-one mentorship from a student-led nonprofit.</p>
          <div className="actions">
            <Link className="btn btn-primary btn-lg" href="/competitions">Register for the Winter Open</Link>
            <SmartLink className="btn btn-secondary btn-lg" href={links.guide}>Read the USABO guide</SmartLink>
          </div>
          <ul className="stats">
            <li>1,500+ competitors</li>
            <li>19 countries</li>
            <li>Mentors include IBO medalists</li>
          </ul>
        </section>

        <div className="questions">
          {questions.map(([art, text]) => (
            <Link key={art} className="card question" href="/archives">
              <span>{text}</span>
              <Art svg={questionArt[art]} />
            </Link>
          ))}
        </div>

      </div>

      <section className="section wrap">
        <h2 className="section-title">Your pathway from your first textbook to national finals</h2>
        <div className="grid-2">
          {programs.map((p) => (
            <SmartLink key={p.title} className="card card-link program" href={p.href}>
              <Preview program={p} small />
              <h3>{p.title}</h3>
              <p>{p.short}</p>
              <span className="more">{p.cta} →</span>
            </SmartLink>
          ))}
        </div>
      </section>

      <section id="testimonials" className="section section-flush wrap">
        <h2 className="section-title">Hear from USABO finalists in our community</h2>
        <div className="grid-2">
          {testimonials.map((t) => (
            <figure key={t.name} className="card quote">
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                <img src={`/img/${t.photo}.webp`} alt="" width="52" height="52" loading="lazy" />
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.title}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="partners wrap">
        <p>In partnership with:</p>
        <div className="partner-row">
          {partners.map((p) => (
            <SmartLink key={p.name} href={p.href}>
              <img src={p.img} alt={p.name} loading="lazy" />
            </SmartLink>
          ))}
        </div>
      </section>

      <section className="section cta wrap">
        <h2 className="section-title">Help the next generation of biologists divide and conquer</h2>
        <p className="lead">We&apos;re looking for question writers, organizers, and especially outreach team members. Or just come hang out with 700+ biology nerds.</p>
        <div className="actions">
          <SmartLink className="btn btn-primary" href={links.staffApplication}>Staff application</SmartLink>
          <SmartLink className="btn btn-secondary" href={links.discord}>Join our Discord</SmartLink>
        </div>
      </section>
    </>
  );
}
