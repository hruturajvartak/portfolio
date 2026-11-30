import { useState } from 'react'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Profile from './components/Profile'
import Experience from './components/Experience'
import CaseStudies from './components/CaseStudies'
import Leadership from './components/Leadership'
import Projects from './components/Projects'
import Competencies from './components/Competencies'
import Patents from './components/Patents'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import ContactModal from './components/ContactModal'

export default function App() {
  const [contactOpen, setContactOpen] = useState(false)
  const openContact = () => setContactOpen(true)
  const closeContact = () => setContactOpen(false)

  return (
    <>
      <ScrollProgress />
      <Navbar onContactClick={openContact} />
      <Hero onContactClick={openContact} />
      <main>
        <Profile />
        <CaseStudies />
        <Leadership />
        <Experience />
        <Projects />
        <Competencies />
        <Patents />
        <Education />
        <Contact onContactClick={openContact} />
      </main>
      <Footer />
      <BackToTop />
      <ContactModal open={contactOpen} onClose={closeContact} />
    </>
  )
}
