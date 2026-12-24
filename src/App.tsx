import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Craft from "./components/Craft";
import Lab from "./components/Lab";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import DocModal from "./components/DocModal";

function App() {
  const [darkMode, setDarkMode] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    try {
      localStorage.setItem("theme", darkMode ? "dark" : "light");
    } catch {
      // storage unavailable; theme just won't persist
    }
  }, [darkMode]);

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen">
      <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} onOpenCv={() => setCvOpen(true)} />
      <main>
        <Hero onOpenCv={() => setCvOpen(true)} />
        <Projects />
        <Craft />
        <Lab />
        <Experience />
        <Education />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <DocModal
        open={cvOpen}
        onClose={() => setCvOpen(false)}
        url="/Mensah_Peprah_Emmanuel_CV.pdf"
        title="CV"
        subtitle="Mensah Peprah Emmanuel • PDF"
      />
    </div>
    </MotionConfig>
  );
}

export default App;
