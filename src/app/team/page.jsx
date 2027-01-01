import PageHero from "@/components/PageHero";
import SmartLink from "@/components/SmartLink";
import { leadershipTeam, sectionLeads, generalTeam, advisoryBoard } from "@/data/team";
import { links } from "@/data/site";
import { pageMetadata } from "@/data/metadata";

export const metadata = pageMetadata({ title: "Team", path: "/team", description: "Meet the students behind Mitosisphere." });

const groups = ["Content", "Outreach", "Technology"];

const initials = (name) => name.split(" ").map((w) => w[0]).slice(0, 2).join("");

function Member({ name, role, photo, photoPosition, showRole }) {
  return (
    <figure className="member">
      {photo ? (
        <img src={`/img/staff/${photo}.webp`} alt={`Photo of ${name}`} loading="lazy" style={{ objectPosition: photoPosition }} />
      ) : (
        <div className="member-fallback" aria-hidden="true">{initials(name)}</div>
      )}
      <figcaption>
        <strong>{name}</strong>
        {showRole && <span>{role}</span>}
      </figcaption>
    </figure>
  );
}

function Group({ title, members, showRole, featured }) {
  if (!members.length) return null;
  return (
    <section>
      <h2>{title}</h2>
      <div className={featured ? "members members-featured" : "members"}>
        {members.map((m) => (
          <Member key={m.name} {...m} showRole={showRole} />
        ))}
      </div>
    </section>
  );
}

export default function Team() {
  return (
    <>
      <PageHero title="Team" lead="The writers, organizers, and builders behind Mitosisphere." />

      <div className="section-tight wrap stack-lg">
        <Group title="Co-presidents" members={leadershipTeam} showRole featured />
        <Group title="Heads of each team" members={sectionLeads} showRole featured />
        {groups.map((name) => (
          <Group key={name} title={`${name} team`} members={generalTeam.filter((m) => m.role === name)} />
        ))}
        <Group title="Advisory board" members={advisoryBoard} />
      </div>

      <section className="section cta wrap">
        <h2 className="section-title">Want to see your name here?</h2>
        <p className="lead">We&apos;re recruiting question writers, organizers, and especially outreach team members.</p>
        <div className="actions">
          <SmartLink className="btn btn-primary" href={links.staffApplication}>Apply to join</SmartLink>
        </div>
      </section>
    </>
  );
}
