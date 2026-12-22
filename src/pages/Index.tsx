import { useEffect, useState } from "react";
import {
  profile,
  quickFacts,
  experience,
  education,
  certificates,
  skills,
  featuredProjects,
  otherProjects,
  type Project,
} from "@/data/portfolio";

const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Highlight the section currently on screen.
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="brand" aria-label="Manav Pathania, back to top">
          <span className="brand-mark" aria-hidden="true">MP</span>
          <span className="brand-name">{profile.name}</span>
        </a>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">Menu</span>
          <span className={open ? "burger burger-open" : "burger"} aria-hidden="true" />
        </button>
        <nav id="nav-links" className={open ? "nav-links nav-links-open" : "nav-links"} aria-label="Sections">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={active === n.id ? "is-active" : undefined}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </a>
          ))}
          <a href={profile.cv} className="btn btn-small" download onClick={() => setOpen(false)}>
            Download CV
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">
            <span className="dot" aria-hidden="true" /> Open to Werkstudent roles in AI · {profile.location}
          </p>
          <h1 id="hero-title">
            {profile.name}{" "}
            <span className="hero-role">{profile.title}</span>
          </h1>
          <p className="lead">{profile.tagline}</p>
          <div className="cta">
            <a className="btn" href={profile.cv} download>Download CV (PDF)</a>
            <a className="btn btn-ghost" href={`mailto:${profile.email}`}>Email me</a>
            <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
        <dl className="facts" aria-label="Key facts">
          {quickFacts.map((f) => (
            <div key={f.label} className="fact">
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Section({ id, title, kicker, children }: { id: string; title: string; kicker?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="section-head">
          {kicker && <p className="kicker">{kicker}</p>}
          <h2 id={`${id}-title`}>{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" title="About me" kicker="In short">
      <div className="about">
        <p>{profile.summary}</p>
        <ul className="about-list">
          <li><strong>What I build:</strong> multi-agent LLM systems, RAG pipelines and the APIs that put them into production.</li>
          <li><strong>What I want next:</strong> apply that to industrial problems (quality, maintenance, documents, automation) in a German team.</li>
          <li><strong>Where:</strong> Amberg, and happy to commute to Nürnberg, Erlangen or Regensburg, or work hybrid or remote.</li>
        </ul>
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Work experience" kicker="Three internships in AI and data">
      <ol className="timeline">
        {experience.map((j) => (
          <li key={j.company} className="job">
            <div className="job-meta">
              <span className="job-dates">{j.dates}</span>
              <span className="job-place">{j.place}</span>
            </div>
            <div className="card job-card">
              <h3>
                {j.role} <span className="at">· {j.company}</span>
              </h3>
              <ul>
                {j.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <Tags tags={j.tags} />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {tags.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="card project">
      <div className="project-top">
        <span className="project-year">{p.year}</span>
        {p.status && <span className="badge badge-wip">{p.status}</span>}
      </div>
      <h3>{p.name}</h3>
      <p>{p.summary}</p>
      {p.highlight && <p className="highlight">★ {p.highlight}</p>}
      <Tags tags={p.tags} />
      <a className="repo-link" href={p.repo} target="_blank" rel="noopener noreferrer">
        View code on GitHub <span aria-hidden="true">→</span>
      </a>
    </article>
  );
}

function Projects() {
  return (
    <Section id="projects" title="Projects" kicker={`${featuredProjects.length + otherProjects.length} projects, all on GitHub`}>
      <h3 className="sub">Featured AI projects</h3>
      <div className="grid">
        {featuredProjects.map((p) => <ProjectCard key={p.repo} p={p} />)}
      </div>
      <h3 className="sub">Earlier projects and learning</h3>
      <ul className="archive">
        {otherProjects.map((p) => (
          <li key={p.repo}>
            <a href={p.repo} target="_blank" rel="noopener noreferrer">
              <span className="archive-name">{p.name}</span>
              <span className="archive-year">{p.year}</span>
            </a>
            <p>{p.summary}</p>
            <Tags tags={p.tags} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills" kicker="Tools I use at work">
      <div className="skills">
        {skills.map((s) => (
          <div key={s.group} className="card skill-group">
            <h3>{s.group}</h3>
            <Tags tags={s.items} />
          </div>
        ))}
      </div>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" title="Education, certificate & publication" kicker="Studying in Germany">
      <div className="edu">
        {education.map((e) => (
          <div key={e.degree} className="card">
            <p className="job-dates">{e.dates}</p>
            <h3>{e.degree}</h3>
            <p className="muted">{e.school} · {e.place}</p>
          </div>
        ))}
        {certificates.map((c) => (
          <div key={c.name} className="card cert">
            <p className="job-dates">{c.valid}</p>
            <h3>{c.name}</h3>
            <p className="muted">{c.issuer}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" title="Let's talk" kicker="Contact">
      <div className="contact card">
        <p>
          I'm looking for a working student position in AI, machine learning or data, up to 20 hours a week during
          the semester. The quickest way to reach me is email.
        </p>
        <div className="cta">
          <a className="btn" href={`mailto:${profile.email}?subject=Werkstudent%20role`}>{profile.email}</a>
          <a className="btn btn-ghost" href={profile.cv} download>Download CV</a>
          <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </Section>
  );
}

const Index = () => {
  return (
    <div className="page">
      <a className="skip" href="#about">Skip to content</a>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.title} · {profile.location}
          </p>
          <p className="muted">
            {profile.degree} · {profile.university} · {profile.educationDates}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
