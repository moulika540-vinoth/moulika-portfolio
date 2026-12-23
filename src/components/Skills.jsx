import Section from './Section.jsx'
import { skills } from '../data.js'
import { SiPython, SiHtml5, SiCss3, SiJavascript, SiReact, SiNodedotjs, SiExpress, SiMongodb, SiStreamlit, SiGit, SiGithub, SiPostman } from 'react-icons/si'
import { VscVscode, VscSparkle } from 'react-icons/vsc'
const icons = { Python: SiPython, HTML: SiHtml5, CSS: SiCss3, JavaScript: SiJavascript, 'React.js': SiReact, 'Node.js': SiNodedotjs, 'Express.js': SiExpress, MongoDB: SiMongodb, Streamlit: SiStreamlit, Git: SiGit, GitHub: SiGithub, Postman: SiPostman, 'VS Code': VscVscode }
export default function Skills() {
  return (<Section id="skills" heading="My Technical Skills">
    <p className="lead">Technologies and areas I have worked with or studied.</p>
    <div className="grid">
      {Object.entries(skills).map(([group, list]) => (<div className="card" key={group}>
        <h3>{group}</h3>
        <ul className="chips">{list.map(s => { const Icon = icons[s] || VscSparkle; return <li key={s}><Icon aria-hidden="true" />{s}</li> })}</ul>
      </div>))}
    </div>
  </Section>)
}
