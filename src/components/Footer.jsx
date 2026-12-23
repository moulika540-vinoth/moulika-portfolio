import Socials from './Socials.jsx'
export default function Footer() {
  return (<footer>
    <p>Designed and Developed by V. Moulika</p>
    <p>© {new Date().getFullYear()}</p>
    <Socials />
  </footer>)
}
