import Section from './Section.jsx'
export default function Extras({ id, heading, items }) {
  if (!items.length) return null
  return (<Section id={id} heading={heading}>
    <div className="grid">{items.map(i => (<div className="card" key={i.title}>
      <h3>{i.title}</h3><p>{i.detail}</p>
      {i.link && <a href={i.link} target="_blank" rel="noreferrer">View</a>}
    </div>))}</div>
  </Section>)
}
