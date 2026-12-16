const experiences = [
  {
    title: "AI Innovation Project Lead Intern",
    org: "DNV",
    period: "Aug 2026 – Dec 2026",
    loc: "Oslo, Norway",
    highlight:
      "I work on a digital innovation project, building a tool that helps analysts in the AI Assurance space work smarter and more efficiently.",
  },
  {
    title: "Founder",
    org: "EksamenBoost",
    period: "Mar 2026 – Present",
    loc: "Oslo, Norway",
    highlight:
      "I started it as exam preparation for University of Oslo students, and 100+ people used that first version. It was a good narrow test, and it showed us the product had to be more ambitious. We’re now launching it as an AI tutor for students anywhere.",
    link: { label: "See EksamenBoost", href: "#project-eksamenboost" },
  },
  {
    title: "Entrepreneurship & Innovation Advisor",
    org: "Insj UiO, iHub & StartupLab",
    period: "Feb 2026 – Present",
    loc: "Oslo, Norway",
    highlight:
      "I advise founders on how to apply AI in their businesses and support teams as they go from idea to go-to-market. I’ve also helped set up partnerships that lower adoption costs for early-stage teams.",
  },
  {
    title: "Go-To-Market Lead",
    org: "Juridex",
    period: "Feb 2026 – May 2026",
    loc: "Oslo, Norway",
    highlight:
      "I worked on the commercial expansion of a Norwegian legaltech startup into Spain, handling the outreach and the demos. I ran three demos and signed one client. I also shared market feedback with the product team.",
  },
  {
    title: "Data Consultant",
    org: "NFQ Advisory Solutions",
    period: "Jan 2024 – Jun 2025",
    loc: "Madrid, Spain",
    highlight:
      "I built cloud data pipelines and BI dashboards for banking and insurance clients, working in small teams and directly with clients. One of the dashboards helped a client reduce their manual reporting time.",
    link: { label: "The HR hiring dashboard I built there", href: "#project-hr-dashboard" },
  },
  {
    title: "Computer Vision AI Researcher",
    org: "ITP Aero (MSc Thesis)",
    period: "Mar – Jul 2023",
    loc: "Madrid, Spain",
    highlight:
      "I designed and trained a computer-vision model to detect defects in aerospace components. The thesis was graded 10/10 with Honors.",
  },
];

export default function Experience() {
  return (
    <section id="experience" data-tone="navy" className="section">
      <div className="shell">
        <div className="split-head">
          <h2>What I’ve worked on.</h2>
          <p className="lead">
            With the experience I’ve gotten so far, I have a good understanding of what tech developments entail in real corporate settings, plus a sense of the factors that must be considered before building real solutions.
          </p>
        </div>

        <ol className="roles">
          {experiences.map((e) => (
            <li key={e.title} className="role">
              <p className="label">
                <span className="block">{e.period}</span>
                <span className="block">{e.loc}</span>
              </p>
              <div>
                <h3>{e.title}</h3>
                <p className="label mt-1">{e.org}</p>
              </div>
              <div className="role-text">
                <p>{e.highlight}</p>
                {e.link && (
                  <a href={e.link.href} className="action action--small mt-3 inline-block">{e.link.label}</a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
