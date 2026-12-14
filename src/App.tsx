import { useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import ContactModal from "./components/ContactModal";

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = useCallback(() => setContactOpen(true), []);
  const closeContact = useCallback(() => setContactOpen(false), []);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero onContactClick={openContact} />
        <Experience />
        <Projects />
        <Skills />
        <Contact onContactClick={openContact} />
      </main>
      <ContactModal isOpen={contactOpen} onClose={closeContact} />
    </MotionConfig>
  );
}
