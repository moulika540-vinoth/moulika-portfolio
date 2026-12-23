import { person } from '../data.js'
import Socials from './Socials.jsx'
export default function Hero() {
  return (<section id="home" className="hero">
    <div>
      <h1>Hello, I'm {person.name}</h1>
      <p className="role">{person.title}</p>
      <p>{person.intro}</p>
      <div className="actions">
        <a className="btn" href="#projects">View My Projects</a>
        <a className="btn ghost" href="#contact">Contact Me</a>
        {person.resume && <a className="btn ghost" href={person.resume} download="V_Moulika_Resume.pdf">Download Resume</a>}
      </div>
      <Socials />
    </div>
    <div className="photo"><img src={person.photo} alt={person.name} width="960" height="1280" /></div>
  </section>)
}
