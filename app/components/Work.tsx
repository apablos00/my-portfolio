import Image from "next/image";
import DashboardViewer from "./DashboardViewer";

const hrDashboard = {
  image: "/projects/hr-dashboard-1.webp",
  status: "BI tool",
  headline: "The hiring dashboard I built for HR",
  meta: "While working as a Data & IT Consultant at NFQ Advisory, HR came to me with a real problem: hiring data was scattered across spreadsheets, with no way to see who was being hired, for which team, or whether they were on track against targets. I sat down with their internal team and built this Power BI dashboard from the ground up to fix that.",
};

const eksamenBoost = {
  image: "/projects/eksamenboost-tutor.webp",
  status: "Founder, 100+ users in the first version",
  headline: "EksamenBoost",
  meta: [
    "After teaching face-to-face and online in platforms like GoStudent and Superprof, I started my own in March 2026. The first version was narrow: exam preparation for the most difficult courses at the University of Oslo’s Faculty of Mathematics and Natural Sciences, chosen from examination statistics and students’ testimonials.",
    "100+ people used it. It was a good test, and it showed us the idea had to be bigger than one city. So we’re now building an AI tutor that explains any course with examples from what each student loves. The waitlist is open, and it launches for the spring semester.",
  ],
  link: "https://eksamenboost.no/?lang=en",
  linkLabel: "Visit eksamenboost.no",
};

const featuredProjects = [
  {
    slug: "activeai",
    tone: "apricot",
    image: "/projects/activeai-mentor.webp",
    status: "Hackathon MVP, top 20 of 56 teams",
    headline: "ActiveAI",
    meta: "Students let AI read and think for them, so they finish faster and learn less. ActiveAI turns that around: you upload a lecture, pick a mentor, and it asks you questions out loud instead of handing you answers. My part was building the MVP, in one weekend in November 2026.",
    links: [
      { label: "Try the demo", href: "https://active-roan.vercel.app" },
      { label: "View code", href: "https://github.com/apablos00/ActIve" },
    ],
  },
  {
    slug: "clearterms",
    tone: "sky",
    image: "/projects/proj-clearterms.webp",
    status: "CTO, PoC (proof of concept/MVP)",
    headline: "ClearTerms",
    meta: "The result of the work of my team, where I act as CTO, during the second semester of my first year of my master at University of Oslo. We built an MVP of a platform focused on streamlining and helping SMBs (small and medium businesses) to find AI-implementation opportunities in their current workflows and processes, making the communication and adoption process frictionless.",
    links: [],
  },
];

const quickProjects = [
  {
    name: "WhatsApp AI Chatbot",
    why: "I wanted to test how an AI assistant should behave inside a tool people already use daily, instead of asking them to learn a new app.",
    tagline: "Handles the full conversation, from routing to context, inside the chat, and lets a person take over at any moment.",
    tags: ["Python", "LLM API", "WhatsApp API"],
    link: "https://github.com/apablos00/whatsapp-chatbot-demo",
  },
  {
    name: "Autius",
    why: "While getting my driving license, lesson slots opened at random and were gone within minutes. I needed to know the second one appeared.",
    tagline: "Monitors the booking page around the clock and pings Discord instantly.",
    tags: ["Python", "Scraping", "Discord API"],
    link: "https://github.com/apablos00/autius-tracker",
  },
];

export default function Work() {
  return (
    <section id="work">
      <div data-tone="white" className="section">
        <div className="shell">
          <div className="split-head">
            <h2>Things I’ve built.</h2>
            <p className="lead">
              Here I show some of the projects I’m most proud of, split in two. Business projects are more recent: products and ventures where I worked on the problem, the users and the go-to-market. Technical projects are from when I worked purely on the engineering side, mostly coding tools and automations.
            </p>
          </div>

          <h3 className="group-title mt-20">Business projects</h3>
          <article id="project-eksamenboost" data-tone="navy" className="room project-lead">
            <div className="room-art">
              <div className="shot shot--wide">
                <Image
                  src={eksamenBoost.image}
                  alt="EksamenBoost explaining the mean with a football team as the example"
                  fill
                  sizes="(max-width: 960px) 92vw, 800px"
                />
              </div>
            </div>
            <div className="room-text">
              <h4 className="project-title">{eksamenBoost.headline}</h4>
              <p className="label mt-2">{eksamenBoost.status}</p>
              {eksamenBoost.meta.map((text) => (
                <p key={text} className="project-text">{text}</p>
              ))}
              <a href={eksamenBoost.link} target="_blank" rel="noopener noreferrer" className="action">{eksamenBoost.linkLabel}</a>
            </div>
          </article>

          <div className="project-pair">
            {featuredProjects.map((p) => (
              <article key={p.slug} id={`project-${p.slug}`}>
                <div data-tone={p.tone} className="room">
                  <div className="shot">
                    <Image
                      src={p.image}
                      alt={`Screenshot of ${p.headline}`}
                      fill
                      sizes="(max-width: 960px) 92vw, 560px"
                    />
                  </div>
                </div>
                <h4 className="project-title">{p.headline}</h4>
                <p className="label mt-2">{p.status}</p>
                <p className="project-text">{p.meta}</p>
                {p.links.length > 0 && (
                  <p className="flex flex-wrap gap-x-6 gap-y-1">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="action">{l.label}</a>
                    ))}
                  </p>
                )}
              </article>
            ))}
          </div>

          <article id="project-hr-dashboard" data-tone="apricot" className="room project-lead">
            <div className="room-art">
              <div className="shot">
                <Image
                  src={hrDashboard.image}
                  alt="Power BI dashboard showing hires by profile, business unit and month"
                  fill
                  sizes="(max-width: 960px) 92vw, 800px"
                />
              </div>
            </div>
            <div className="room-text">
              <h4 className="project-title">{hrDashboard.headline}</h4>
              <p className="label mt-2">{hrDashboard.status}</p>
              <p className="project-text">{hrDashboard.meta}</p>
              <DashboardViewer />
            </div>
          </article>
        </div>
      </div>
      <div data-tone="sky" className="section">
        <div className="shell">
          <h3 className="group-title mb-8">Technical projects</h3>
          <ul>
            {quickProjects.map((q) => (
              <li key={q.name} className="tool">
                <div>
                  <h4>{q.name}</h4>
                  <p className="label mt-1">{q.tags.join(", ")}</p>
                </div>
                <p className="max-w-[38rem]">{q.tagline} {q.why}</p>
                <p>
                  <a
                    href={q.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action"
                    aria-label={`View code for ${q.name}`}
                  >
                    View code
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
