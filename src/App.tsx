import { useEffect } from "react";
import { useLocation } from "react-router";
import Hero from "./pages/Hero/page";
import Header from "./pages/Header/page";
import About from "./pages/About/page";
import Skills from "./pages/Skills/page";
import Projects from "./pages/Projects/page";
import Experience from "./pages/Experience/page";
import Education from "./pages/Education/Education";
import Contact from "./pages/Contact/page";

export default function App() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
}, [hash]);

return (
    <div className="dark-theme bg-[#08080a] text-white selection:bg-[#F5B04C] selection:text-black">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-white/[0.06] bg-[#08080a] py-8 text-zinc-400">
        <div className="w-full max-w-[1460px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
          <p>&copy; {new Date().getFullYear()} Ankit Kumar. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#home" className="hover:text-[#F5B04C] transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-[#F5B04C] transition-colors">
              About
            </a>
            <a href="#projects" className="hover:text-[#F5B04C] transition-colors">
              Projects
            </a>
            <a href="#contact" className="hover:text-[#F5B04C] transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
    );
}
