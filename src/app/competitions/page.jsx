import PageHero from "@/components/PageHero";
import SmartLink from "@/components/SmartLink";
import { currentExam, links } from "@/data/site";
import { pageMetadata } from "@/data/metadata";

export const metadata = pageMetadata({
  title: "Competitions",
  path: "/competitions",
  description: "The p+q=1 and (p+q)²=1 exams mirror the USABO Open and Semifinal, for high school students worldwide.",
});

const competitions = [
  {
    tag: "Round 1: Opens",
    title: "p + q = 1",
    subtitle: "Mirrors the USABO Open Exam",
    body: "The first round of our competition, mirroring the difficulty of the USABO Open exam.",
    facts: [["Questions", "50 multiple choice"], ["Time", "50 minutes"], ["Choices", "5 per question"]],
  },
  {
    tag: "Round 2: Semifinal",
    title: <>(p + q)<sup>2</sup> = 1</>,
    subtitle: "Mirrors the USABO Semifinal Exam",
    body: "The second round corresponds to the USABO Semifinal exam, with a longer, deeper paper.",
    facts: [["Questions", "100 total"], ["Time", "120 minutes"], ["Mix", "65 MCQ + 35 multiple T/F"]],
  },
  {
    tag: "Year-round",
    title: "Monthly Challenges",
    subtitle: "Practice between seasons",
    body: "A fresh problem set every month at varied difficulty levels, with community discussion.",
    facts: [["Released", "Every month"], ["Solutions", "Full, detailed"], ["Past sets", "View archive", "/archives#monthly"]],
  },
  {
    tag: "Science Bowl format",
    title: "BioBowl",
    subtitle: "Rapid-fire biology questions",
    body: "Fast-paced biology packets, played in the style of Science Bowl.",
    facts: [["Questions", "Rapid-fire"], ["Format", "Science Bowl"], ["Packets", "View archive", "/archives#biobowl"]],
  },
];

const steps = [
  ["Register", "Sign up with the registration form. It only takes a minute."],
  ["Read the rules", "Exams are online and open all day. Read the official rules before you start."],
  ["Take the exam", "Sit the exam on test day, any time within the window."],
  ["Get results", "Top performers receive prizes and certificates. Past papers go into our archive."],
];

export default function Competitions() {
  return (
    <>
      <PageHero title={currentExam.name.replace(/ Exam$/, "")} />

      <section className="section-tight wrap">
        <div className="card exam">
          <div className="exam-main">
            <span className="tag">{currentExam.status}</span>
            <p>{currentExam.summary}</p>
            <div className="actions actions-start">
              <SmartLink className="btn btn-primary" href={currentExam.registerUrl}>Register now</SmartLink>
              <SmartLink className="btn btn-secondary" href={links.rules}>Read the rules</SmartLink>
            </div>
          </div>
          <dl className="exam-facts">
            {currentExam.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section wrap">
        <h2 className="section-title">Our competitions</h2>
        <div className="grid-2">
          {competitions.map((c) => (
            <article key={c.tag} className="card competition">
              <span className="tag">{c.tag}</span>
              <h3>{c.title}</h3>
              <p className="subtitle">{c.subtitle}</p>
              <p>{c.body}</p>
              <dl className="facts">
                {c.facts.map(([k, v, href]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{href ? <SmartLink href={href}>{v}</SmartLink> : v}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-flush wrap">
        <h2 className="section-title">Competition steps</h2>
        <ol className="flow">
          {steps.map(([title, body]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section section-flush wrap">
        <div className="grid-2">
          <SmartLink className="card card-link" href={links.updatesSignup}>
            <h3>Never miss an exam</h3>
            <p>Get an email when registration opens for our next competition.</p>
            <span className="more">Sign up for updates →</span>
          </SmartLink>
          <SmartLink className="card card-link" href="/archives">
            <h3>Practice with past papers</h3>
            <p>Every past p+q exam and monthly challenge, with full solutions.</p>
            <span className="more">Browse the archive →</span>
          </SmartLink>
        </div>
      </section>
    </>
  );
}
