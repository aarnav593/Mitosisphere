import PageHero from "@/components/PageHero";
import SmartLink from "@/components/SmartLink";
import { links } from "@/data/site";
import { pageMetadata } from "@/data/metadata";

export const metadata = pageMetadata({
  title: "Archives",
  path: "/archives",
  description: "Past p+q=1 and (p+q)²=1 exams, monthly challenges, and BioBowl packets, with full solutions.",
});

// A paper is [title, file slug, optional solutions label]; files live at
// /archives/<slug>-exam.pdf and -solutions.pdf.
const sections = [
  {
    id: "exams",
    heading: "p+q exam series",
    blurb: "Full past papers from our USABO-style competitions.",
    papers: [
      ["2026 Fall p+q=1", "2026-fall-pq"],
      ["2026 (p+q)²=1", "2026-pq2"],
      ["2025 Fall p+q=1", "2025-fall-pq"],
      ["2025 Summer p+q=1", "2025-pq-set2"],
      ["p+q=1 Practice Exam", "practice-sample"],
    ],
  },
  {
    id: "biobowl",
    heading: "BioBowl packets",
    blurb: "Rapid-fire questions in Science Bowl format.",
    folder: ["All BioBowl packets", links.bioBowlPackets],
  },
  {
    id: "monthly",
    heading: "Monthly challenges",
    blurb: "Shorter problem sets released throughout the year.",
    papers: [
      ["2026 Summer Challenge", "2026-summer-challenge", "Answer key"],
      ["April 2026 Challenge", "2026-04-monthly"],
      ["September 2025 Challenge", "2025-09-monthly"],
      ["August 2025 Challenge", "2025-08-monthly"],
      ["July 2025 Challenge", "2025-07-monthly"],
      ["June 2025 Challenge", "2025-06-monthly"],
      ["May 2025 Challenge", "2025-05-monthly"],
    ],
  },
];

export default function Archives() {
  return (
    <>
      <PageHero
        title="Archives"
        lead="Past exams and solutions from our p+q exam series, BioBowl, and monthly challenges."
      />

      <nav className="jump-links" aria-label="Archive sections">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`}>{s.heading}</a>
        ))}
      </nav>

      <div className="section-tight wrap-narrow stack-lg">
        {sections.map((s) => (
          <section key={s.id} id={s.id}>
            <h2>{s.heading}</h2>
            <p className="muted">{s.blurb}</p>
            <ul className="card papers">
              {s.folder && (
                <li>
                  <h3>{s.folder[0]}</h3>
                  <div className="paper-actions">
                    <SmartLink className="btn btn-primary btn-sm" href={s.folder[1]}>Open in Google Drive</SmartLink>
                  </div>
                </li>
              )}
              {s.papers?.map(([title, slug, answers = "Solutions"]) => (
                <li key={slug}>
                  <h3>{title}</h3>
                  <div className="paper-actions">
                    <SmartLink className="btn btn-outline btn-sm" href={`/archives/${slug}-exam.pdf`} aria-label={`${title}: exam`}>Exam</SmartLink>
                    <SmartLink className="btn btn-soft btn-sm" href={`/archives/${slug}-solutions.pdf`} aria-label={`${title}: ${answers.toLowerCase()}`}>{answers}</SmartLink>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
