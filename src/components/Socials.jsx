import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa6'
import { person } from '../data.js'
export default function Socials() {
  return (<div className="socials">
    <a href={person.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
    <a href={person.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
    <a href={`mailto:${person.email}`} aria-label="Email"><FaEnvelope /></a>
  </div>)
}
