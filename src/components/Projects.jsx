import Section from './Section.jsx'
import { projects } from '../data.js'
export default function Projects() {
  return (<Section id="projects" heading="My Projects">
    <div className="grid">
      {projects.map(p => (<article className="card project" key={p.name}>
        <span className="icon" aria-hidden="true">{p.icon}</span>
        <h3>{p.name}</h3>
        <p>{p.text}</p>
        <ul className="tags">{p.tags.map(t => <li key={t}>{t}</li>)}</ul>
        <div className="actions">
          {p.github && <a className="btn ghost" href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
          {p.demo && <a className="btn" href={p.demo} target="_blank" rel="noreferrer">Live Demo</a>}
        </div>
      </article>))}
    </div>
  </Section>)
}
