import type { ReactNode } from "react";

/* The years the timeline covers. Bars are placed by month inside them. */
const YEARS = [2023, 2024, 2025, 2026];
const MONTHS = YEARS.length * 12;

type Role = {
  title: string;
  org: ReactNode;
  period: string;
  start: [year: number, month: number];
  /* Leave out while the role is ongoing: the bar then runs to the edge. */
  end?: [year: number, month: number];
  result: ReactNode;
};

const roles: Role[] = [
  {
    title: "Student AI Innovation Project Lead",
    org: "DNV, Oslo",
    period: "Aug – Dec 2026",
    start: [2026, 8],
    end: [2026, 12],
    result: "I work on a tool for analysts in AI Assurance.",
  },
  {
    title: "CEO & Founder",
    org: <><a href="#project-eksamenboost" className="action action--small">EksamenBoost</a>, Oslo</>,
    period: "Mar 2026 – Present",
    start: [2026, 3],
    result: "I’m building an AI tutor. 100+ people used the first version.",
  },
  {
    title: "Entrepreneurship & Innovation Advisor",
    org: "Insj UiO, Oslo",
    period: "Feb – Dec 2026",
    start: [2026, 2],
    end: [2026, 12],
    result: "I help founders use AI in their business.",
  },
  {
    title: "GTM",
    org: "Juridex, Oslo",
    period: "Feb – May 2026",
    start: [2026, 2],
    end: [2026, 5],
    result: "I ran three demos in Spain and signed one client.",
  },
  {
    title: "Data & IT Consultant",
    org: "Nfq Advisory, Solutions, Outsourcing, Madrid",
    period: "Jan 2024 – Jun 2025",
    start: [2024, 1],
    end: [2025, 6],
    result: <>I built data pipelines and <a href="#project-hr-dashboard" className="action">dashboards</a> for banks and insurers.</>,
  },
  {
    title: "AI Innovation Trainee: Computer Vision",
    org: "ITP Aero, Madrid",
    period: "Mar – Jul 2023",
    start: [2023, 3],
    end: [2023, 7],
    result: "I trained a model to find defects in aerospace parts. It was also my MSc thesis, graded 10/10 with Honors.",
  },
];

/* Grid line where a month starts. */
const line = ([year, month]: [number, number]) => (year - YEARS[0]) * 12 + month;

function Span({ start, end, period }: Pick<Role, "start" | "end" | "period">) {
  const from = line(start);
  const to = end ? line(end) + 1 : MONTHS + 1;
  /* The dates hang from the end of the bar that has room for them. */
  const late = from > MONTHS / 2;
  return (
    <div className="role-span" style={{ gridTemplateColumns: `repeat(${MONTHS}, minmax(0, 1fr))` }}>
      <p className="label" style={{ gridColumn: late ? `1 / ${to}` : `${from} / -1`, textAlign: late ? "right" : "left" }}>{period}</p>
      <span className="role-bar" style={{ gridColumn: `${from} / ${to}` }} />
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" data-tone="navy" className="section">
      <div className="shell">
        <div className="split-head">
          <h2>What I’ve worked on.</h2>
          <p className="lead">
            I have a good understanding of what tech developments entail in real corporate settings, and what to consider before building.
          </p>
        </div>

        <div className="roles">
          <div className="role-years label" aria-hidden="true">
            {YEARS.map((year) => <span key={year}>{year}</span>)}
          </div>
          <ol>
            {roles.map((role) => (
              <li key={role.title} className="role">
                <div>
                  <h3>{role.title}</h3>
                  <p className="label">{role.org}</p>
                </div>
                <p className="role-result">{role.result}</p>
                <Span start={role.start} end={role.end} period={role.period} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
