import { person, releases, projects, skills, heroDiff } from "./content";
import { ArrowDown, ArrowOut, Mail } from "./icons";
import Effects from "./effects";

const rail = [
  ...releases.map((r) => ({
    id: r.id,
    label: r.tag,
    flag: `${r.title} · ${r.when}`,
    hue: r.hue,
    onHue: r.onHue,
    weight: Math.sqrt(r.months), // taller = longer tenure, softened so short stints stay legible
    release: true,
  })),
  { id: "projects", label: "Projects", flag: "", hue: "var(--ink)", onHue: "var(--paper)", weight: 0, release: false },
  { id: "stack", label: "Stack", flag: "", hue: "var(--ink)", onHue: "var(--paper)", weight: 0, release: false },
  { id: "contact", label: "Contact", flag: "", hue: "var(--ink)", onHue: "var(--paper)", weight: 0, release: false },
];

const sign = (d: string) => (d.startsWith("−") ? "minus" : d.startsWith("+") ? "plus" : "mark");

// Wraps the number inside a line so it can be set heavier than the words around it.
function withNum(text: string, num?: string) {
  if (!num) return text;
  const i = text.indexOf(num);
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <b>{num}</b>
      {text.slice(i + num.length)}
    </>
  );
}

export default function Home() {
  const latest = releases[0];
  const versionItems = [person.role, ...person.stack, person.place];
  return (
    <>
      <a className="skip" href="#wiyse">
        Skip to experience
      </a>

      <header className="bar">
        <a href="#top" className="bar-name" aria-label="Avinash Kumar, back to top">
          <span className="bar-slot">
            <span className="bar-doc">Release notes</span>
            <span className="bar-name-text" aria-hidden>
              {person.name}
            </span>
          </span>
        </a>
        <nav className="bar-actions" aria-label="Contact">
          <a className="btn btn-action" href={`mailto:${person.email}`}>
            <Mail />
            Email me
          </a>
          <a className="btn" href={person.resume} download>
            <ArrowDown />
            Resume
          </a>
        </nav>
      </header>

      <nav className="rail" aria-label="Sections">
        <ol>
          {rail.map((t) => (
            <li
              key={t.id}
              className={t.release ? "is-release" : undefined}
              style={{ flexGrow: t.weight, ["--hue" as string]: t.hue, ["--on-hue" as string]: t.onHue }}
            >
              <a href={`#${t.id}`} data-rail={t.id} aria-label={t.flag ? `${t.label}, ${t.flag}` : t.label}>
                <span className="rail-label">{t.label}</span>
                {t.flag && (
                  <span className="rail-flag" aria-hidden>
                    {t.flag}
                  </span>
                )}
              </a>
            </li>
          ))}
        </ol>
        <span className="rail-now" aria-hidden />
      </nav>

      <main className="sheet" id="top">
        <section className="hero" aria-labelledby="name" style={{ ["--hue" as string]: latest.hue, ["--on-hue" as string]: latest.onHue }}>
          <div className="hero-head">
            <h1 id="name" className="name" data-name>
              {person.name}
            </h1>
            <p className="hero-release">
              <span className="hero-tag">{latest.tag}</span>
              <span>Latest release</span>
            </p>
            <p className="version-line">
              {versionItems.map((v, i) => (
                <span key={v}>
                  {v}
                  {i < versionItems.length - 1 && <i aria-hidden> ·</i>}
                </span>
              ))}
            </p>
          </div>

          <div className="hero-diff" aria-label="What changed in the latest release">
            <p className="hunk">@@ {heroDiff.range} @@</p>
            <ul>
              {heroDiff.added.map((a, i) => (
                <li key={a.text} className={`dl dl-plus${a.lead ? " dl-lead" : ""}`} style={{ ["--i" as string]: i }}>
                  <span className="dl-sign" aria-hidden>
                    +
                  </span>
                  <span className="dl-text">{withNum(a.text, a.num)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <h2 className="section-title" id="experience">
          Experience
        </h2>

        {releases.map((r) => (
          <section
            key={r.id}
            id={r.id}
            className={`release${r.latest ? " is-latest" : ""}`}
            style={{ ["--hue" as string]: r.hue, ["--on-hue" as string]: r.onHue }}
            aria-labelledby={`${r.id}-title`}
            data-release
          >
            <header className="release-head">
              <p className="release-tag">{r.tag}</p>
              <div className="release-id">
                <h3 id={`${r.id}-title`}>{r.title}</h3>
                <p>
                  {r.role} · {r.when} · {r.where}
                </p>
              </div>
            </header>

            <div className="release-body">
              {r.summary && <p className="release-summary">{r.summary}</p>}
              {r.changes.map((c, ci) => (
                <div key={c.kind} className="change">
                  <h4>{c.kind}</h4>
                  <ul>
                    {c.lines.map((l, li) => (
                      <li key={l.text} className="line" style={{ ["--i" as string]: ci * 3 + li }}>
                        <span className={`gutter ${l.diff ? sign(l.diff) : c.kind === "Changed" ? "tilde" : "plus"}`}>
                          {l.diff ? (
                            <span data-count={l.diff}>{l.diff}</span>
                          ) : c.kind === "Changed" ? (
                            "~"
                          ) : (
                            "+"
                          )}
                        </span>
                        <span className="line-text">{l.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}

        <section id="projects" className="block" aria-labelledby="projects-title">
          <h2 className="section-title" id="projects-title">
            Projects
          </h2>
          <ol className="projects">
            {projects.map((p) => (
              <li key={p.name} className="project">
                <div className="project-head">
                  <h3>{p.name}</h3>
                  <p className="project-date">{p.date}</p>
                </div>
                <p className="project-what">{p.what}</p>
                <ul className="project-points">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <p className="project-stack">{p.stack.join(" · ")}</p>
                <p className="project-links">
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer">
                      Live demo <ArrowOut />
                    </a>
                  )}
                  <a href={p.source} target="_blank" rel="noreferrer">
                    Source <ArrowOut />
                  </a>
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section id="stack" className="block" aria-labelledby="stack-title">
          <h2 className="section-title" id="stack-title">
            Stack
          </h2>
          <dl className="stack">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <h2 className="contact-title" id="contact-title">
            Let’s work together
          </h2>
          <p className="contact-note">Open to full-time roles. Freelance projects are welcome too.</p>
          <a className="contact-email" href={`mailto:${person.email}`}>
            {person.email}
          </a>
          <ul className="contact-links">
            <li>
              <a href={person.phoneHref}>{person.phone}</a>
            </li>
            {person.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer">
                  {l.label} <ArrowOut />
                </a>
              </li>
            ))}
            <li>
              <a href={person.resume} download>
                Resume PDF <ArrowDown />
              </a>
            </li>
          </ul>
          <p className="colophon">
            © {new Date().getFullYear()} {person.name} · {person.place} ·{" "}
            <a href="https://github.com/avikumar0/portfolio" target="_blank" rel="noreferrer">
              Source of this site
            </a>
          </p>
        </section>
      </main>

      <Effects />
    </>
  );
}
