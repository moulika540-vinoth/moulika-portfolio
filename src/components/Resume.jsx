import Section from './Section.jsx'
import { person } from '../data.js'
export default function Resume() {
  return (<Section id="resume" heading="My Resume">
    <div className="card center">
      <p>Explore my educational background, technical skills and development projects.</p>
      {person.resume ? (<div className="actions">
        <a className="btn" href={person.resume} target="_blank" rel="noreferrer">View Resume</a>
        <a className="btn ghost" href={person.resume} download="V_Moulika_Resume.pdf">Download Resume</a>
      </div>) : <p className="lead">Resume coming soon.</p>}
    </div>
  </Section>)
}
