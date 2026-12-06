import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router";
import Hero from "./pages/Hero/page";
import Header from "./pages/Header/page";
import About from "./pages/About/page";
import Skills from "./pages/Skills/page";
import Experience from "./pages/Experience/page";
import Projects from "./pages/Projects/page";
import Contact from "./pages/Contact/page";
import Education from "./pages/Education/Education";

export default function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, hash]);

  return (
    <div className="dark-theme selection:bg-[#F5B04C] selection:text-black">
      <Header />
      <Routes>
        <Route path="/skills" element={<Skills />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/education" element={<Education />} />
        <Route
          path="*"
          element={
            <>
              <Hero />
              <About />
            </>
          }
        />
      </Routes>
    </div>
  );
}
