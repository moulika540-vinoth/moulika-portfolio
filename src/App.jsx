import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Extras from './components/Extras.jsx'
import Resume from './components/Resume.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { internships, certificates } from './data.js'

export default function App() {
  return (<>
    <Navbar />
    <main>
      <Hero /><About /><Skills /><Projects />
      <Extras id="internship" heading="Internship" items={internships} />
      <Extras id="certifications" heading="Certifications" items={certificates} />
      <Resume /><Contact />
    </main>
    <Footer />
  </>)
}
