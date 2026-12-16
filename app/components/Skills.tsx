import Joint from "./Joint";

type RecordRow = {
  title: string;
  org: string;
  period?: string;
  links?: { label: string; href: string }[];
};

const businessRows: RecordRow[] = [
  {
    title: "MSc Entrepreneurship & Innovation Management",
    org: "University of Oslo",
    period: "2025 – now",
  },
  {
    title: "Founder, EksamenBoost",
    org: "100+ users in the first version",
    period: "Mar 2026 – now",
    links: [{ label: "EksamenBoost", href: "#project-eksamenboost" }],
  },
  { title: "Go-To-Market Lead, Juridex", org: "Spanish market: 3 demos, 1 client signed", period: "Feb – May 2026" },
  { title: "Entrepreneurship & Innovation Advisor", org: "Insj UiO, iHub & StartupLab Oslo", period: "Now" },
  { title: "AI Innovation Project Lead Intern", org: "DNV", period: "Aug – Dec 2026" },
];

const techRows: RecordRow[] = [
  {
    title: "CTO, ClearTerms",
    org: "Student venture at StartupLab Oslo",
    links: [{ label: "ClearTerms", href: "#project-clearterms" }],
  },
  {
    title: "Data Consultant, NFQ Advisory Solutions",
    org: "Banking & insurance data pipelines",
    period: "2024–25",
    links: [{ label: "The HR hiring dashboard", href: "#project-hr-dashboard" }],
  },
  { title: "MSc Applied AI", org: "UC3M, thesis graded 10/10 with Honors", period: "2022 – 2023" },
  { title: "BSc Computer Engineering", org: "UC3M + NTNU", period: "2018 – 2022" },
];

const traits = [
  {
    title: "On my own",
    items: [
      { title: "Growth mindset", desc: "EksamenBoost worked as a narrow test in Oslo. Instead of settling for that, we rebuilt it for a much bigger audience." },
      { title: "Versatility", desc: "At ClearTerms I’m the CTO. At Juridex I led go-to-market. I can fix the bug and plan the launch." },
    ],
  },
  {
    title: "In a team",
    items: [
      { title: "Empathy", desc: "I listen before I build. The hiring dashboard started by sitting down with the HR team to learn what they needed to see." },
      { title: "Communication", desc: "Speaking up didn’t always come naturally to me. I’ve worked deliberately at it, and since then I’ve run client demos and advised founders." },
    ],
  },
];

function Side({ side, title, rows }: { side: "side-a" | "side-b"; title: string; rows: RecordRow[] }) {
  return (
    <div className={`side ${side}`}>
      <h3>{title}</h3>
      <ul>
        {rows.map((row) => (
          <li key={row.title} className="record">
            <p className="record-title">{row.title}</p>
            <p className="label">{row.org}</p>
            {row.period && <p className="label">{row.period}</p>}
            {row.links && (
              <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                {row.links.map((l) => (
                  <a key={l.href} href={l.href} className="action action--small">{l.label}</a>
                ))}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills">
      <div data-tone="white" className="section">
        <div className="shell">
          <div className="split-head">
            <h2>I stand right between business and technology.</h2>
            <p className="lead">
              I love bringing technical solutions to real-life problems, but I love even more finding those problems and opportunities, and exploring the most feasible solutions in the tech and AI space. This is how I’m forming my double-sided background so far, between both disciplines.
            </p>
          </div>

          <div className="meeting">
            <Side side="side-a" title="Business & Innovation" rows={businessRows} />
            <div className="meeting-joint">
              <Joint />
            </div>
            <Side side="side-b" title="AI & Technology" rows={techRows} />
          </div>

        </div>
      </div>
      <div data-tone="apricot" className="section">
        <div className="shell traits">
          <div>
            <h2>How is it to work with me?</h2>
            <p className="mt-6 max-w-[34rem]">
              I’m very into self-development and improving every day, and I try to keep a critical but constructive view of myself. Here is what that looks like, working alone and in a team.
            </p>
          </div>
          <div className="traits-sides">
            {traits.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <dl>
                  {group.items.map((t) => (
                    <div key={t.title}>
                      <dt>{t.title}</dt>
                      <dd>{t.desc}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
