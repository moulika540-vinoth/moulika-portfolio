import Section from './Section.jsx'
import { person, education } from '../data.js'
export default function About() {
  return (<Section id="about" heading="About Me">
    <div className="split">
      <p>{person.about}</p>
      <dl className="card">{education.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </div>
  </Section>)
}
