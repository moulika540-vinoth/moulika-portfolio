import { useEffect, useState } from 'react'
const links = ['Home', 'About', 'Skills', 'Projects', 'Resume', 'Contact']
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const onScroll = () => {
      let current = 'home'
      links.forEach(l => {
        const el = document.getElementById(l.toLowerCase())
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = l.toLowerCase()
      })
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = 'contact'
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (<nav className="nav">
    <a href="#home" className="logo">V. Moulika</a>
    <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? '✕' : '☰'}</button>
    <ul className={open ? 'open' : ''}>
      {links.map(l => <li key={l}><a href={`#${l.toLowerCase()}`} className={active === l.toLowerCase() ? 'active' : ''} onClick={() => setOpen(false)}>{l}</a></li>)}
    </ul>
  </nav>)
}
