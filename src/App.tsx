import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Craft from "./components/Craft";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Blog from "./components/Blog";
import BlogPage from "./components/BlogPage";
import DocModal from "./components/DocModal";

function App() {
  const [darkMode, setDarkMode] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  const [cvOpen, setCvOpen] = useState(false);

  // minimal hash routing: "#/blog" and "#/blog/<slug>" show the blog, anything else is the home page
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const blogRoute = hash.match(/^#\/blog(?:\/([\w-]+))?\/?$/);
  const onBlog = blogRoute !== null;
  const slug = blogRoute?.[1];

  useEffect(() => {
    if (onBlog) {
      window.scrollTo(0, 0);
    } else if (hash.length > 1) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash, onBlog]);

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
        {onBlog ? (
          <BlogPage slug={slug} />
        ) : (
          <>
            <Hero onOpenCv={() => setCvOpen(true)} />
            <Projects />
            <Craft />
            <Blog />
            <Experience />
            <Education />
            <Skills />
            <Contact />
          </>
        )}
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
