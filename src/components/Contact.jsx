import { useState } from 'react'
import Section from './Section.jsx'
import Socials from './Socials.jsx'
import { person } from '../data.js'
const empty = { name: '', email: '', subject: '', message: '' }
export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const [bot, setBot] = useState('')
  const change = e => setForm({ ...form, [e.target.name]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    const err = {}
    Object.keys(empty).forEach(k => { if (!form[k].trim()) err[k] = `Please enter your ${k}.` })
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) err.email = 'Please enter a valid email, like name@example.com.'
    setErrors(err)
    if (Object.keys(err).length) return setStatus('')
    setStatus('sending')
    try {
      if (import.meta.env.DEV) throw new Error('Netlify Forms is not available locally')
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': 'contact', 'bot-field': bot, ...form }).toString() })
      if (!res.ok) throw new Error(res.status)
      setStatus('ok'); setForm(empty)
    } catch { setStatus('fail') }
  }

  return (<Section id="contact" heading="Let's Connect">
    <div className="split">
      <div>
        <p>I'm always interested in learning, collaborating and exploring new opportunities. Feel free to connect with me.</p>
        {[['Email', person.email, `mailto:${person.email}`], ['GitHub', person.github, person.github], ['LinkedIn', person.linkedin, person.linkedin]].map(([label, text, url]) =>
          <p key={label} className="detail"><strong>{label}</strong><br /><a href={url} target="_blank" rel="noreferrer">{text}</a></p>)}
        <Socials />
      </div>
      <form className="card" onSubmit={submit} noValidate>
        <input hidden name="bot-field" value={bot} onChange={e => setBot(e.target.value)} />
        {Object.keys(empty).map(k => {
          const Field = k === 'message' ? 'textarea' : 'input'
          return (<label key={k}>{k[0].toUpperCase() + k.slice(1)}
            <Field name={k} type={Field === 'input' ? (k === 'email' ? 'email' : 'text') : undefined} rows={k === 'message' ? 5 : undefined} value={form[k]} onChange={change} aria-invalid={!!errors[k]} />
            {errors[k] && <small>{errors[k]}</small>}
          </label>)
        })}
        <button className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send Message'}</button>
        <p role="status">{status === 'ok' && 'Message sent. Thank you!'}{status === 'fail' && `Message not sent. Please email ${person.email} instead.`}</p>
      </form>
    </div>
  </Section>)
}
