import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { id: "home", text: "Home", href: "#home" },
  { id: "about", text: "About", href: "#about" },
  { id: "skills", text: "Skills", href: "#skills" },
  { id: "projects", text: "Projects", href: "#projects" },
  { id: "experience", text: "Experience", href: "#experience" },
  { id: "education", text: "Education", href: "#education" },
  { id: "contact", text: "Contact", href: "#contact" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });

    const sectionIds = navLinks.map((link) => link.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -50% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

    const handleNavClick = (id: string) => {
      setActiveSection(id);
      setIsMenuOpen(false);
    };

    return (
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
            ? "bg-[#08080a]/90 backdrop-blur-md border-b border-white/[0.06] shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
            : "bg-transparent"
          }`}
      >
      <div className="w-full max-w-[1460px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2.5 lg:pt-5 lg:pb-3 xl:pt-6 xl:pb-4 flex items-center justify-between">
                {/* Logo */}
                <a
                  href="#home"
                  onClick={() => handleNavClick("home")}
                  className="group flex items-center gap-2.5 lg:gap-3 select-none"
                >
                  <div className="relative flex items-center justify-center">
                    <svg
                      className="w-8 h-7 lg:w-9 lg:h-8 transition-transform duration-300 group-hover:scale-105"
                      viewBox="0 0 46 32"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <polygon points="2,29 12,3 17,3 23,29 18,29 14.5,11 7.5,29" fill="white" />
                      <polygon points="9,20 18.5,20 17.5,24 7.5,24" fill="#F5B04C" />
                      <polygon points="24,3 29,3 29,29 24,29" fill="white" />
                      <polygon points="29,15 39,3 44.5,3 33.5,16" fill="white" />
                      <polygon points="29.5,16 33.5,13.5 45,29 39,29" fill="#F5B04C" />
                    </svg>
                  </div>
                  <span className="text-white font-semibold text-base lg:text-lg tracking-tight">
                    Ankit Kumar
                  </span>
                </a>

                {/* Nav Links */}
                <nav className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-9 text-xs lg:text-sm">
                  {navLinks.map(({ id, text, href }) => {
                    const active = activeSection === id;
                    return (
                      <a
                        key={id}
                        href={href}
                        onClick={() => handleNavClick(id)}
                        className={`relative py-1 flex flex-col items-center transition-colors duration-200 ${active ? "text-white font-medium" : "text-zinc-400 hover:text-white"
                          }`}
                      >
          <span>{text}</span>
          {active && (
            <span className="absolute -bottom-1.5 w-7 h-[2.5px] bg-[#F5B04C] rounded-full shadow-[0_0_10px_#F5B04C]" />
          )}
        </a>
        );
          })}
      </nav>

        {/* Right CTA Button & Mobile Menu Toggle */ }
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={() => handleNavClick("contact")}
            className="group relative inline-flex items-center gap-2 px-4 py-2 lg:px-5 lg:py-2.5 rounded-full border border-[#F5B04C]/70 hover:border-[#F5B04C] bg-[#F5B04C]/[0.04] hover:bg-[#F5B04C]/15 text-white text-xs lg:text-sm font-medium transition-all duration-300 hover:shadow-[0_0_20px_rgba(245,176,76,0.28)]"
          >
            <span>Let&apos;s Talk</span>
            <svg
              className="w-3.5 h-3.5 text-[#F5B04C] transition-transform duration-200 group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

    {/* Mobile Menu */ }
    {
      isMenuOpen && (
        <div className="md:hidden bg-[#08080a]/95 backdrop-blur-md border-b border-white/10 px-6 pb-5 pt-2">
          <nav className="flex flex-col gap-2 text-sm">
            {navLinks.map(({ id, text, href }) => {
              const active = activeSection === id;
              return (
                  <a
                  key={id}
                  href={href}
                  onClick={() => handleNavClick(id)}
                  className={`py-2 px-3 rounded-lg transition-colors ${active
                      ? "text-[#F5B04C] bg-white/5 font-medium"
                      : "text-zinc-300 hover:text-white hover:bg-white/5"
                    }`}
                >
                  { text }
                </a>
          );
            })}
        </nav>
        </div >
      )
}
    </header >
  );
}
