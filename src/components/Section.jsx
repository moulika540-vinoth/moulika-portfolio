export default function Section({ id, heading, children }) {
  return <section id={id} className="section"><h2>{heading}</h2>{children}</section>
}
