import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router";
import { Menu, X } from "lucide-react";

const navLinks = [
  { id: "home", text: "Home", to: "/" },
  { id: "about", text: "About", to: "/#about" },
  { id: "skills", text: "Skills", to: "/skills" },
  { id: "projects", text: "Projects", to: "/projects" },
  { id: "experience", text: "Experience", to: "/experience" },
  { id: "contact", text: "Contact", to: "/contact" },
];

export default function Header() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isLinkActive = (id: string, to: string) => {
    if (id === "about") {
      return location.pathname === "/" && location.hash === "#about";
    }
    if (id === "home") {
      return location.pathname === "/" && location.hash !== "#about";
    }
    return location.pathname === to;
  };

  return (
    <header
      className={`${isHome
          ? "absolute top-0 left-0 right-0 z-30 bg-transparent"
          : "fixed top-0 left-0 right-0 z-50 bg-[#08080a]/90 backdrop-blur-md border-b border-white/[0.06]"
        }`}
    >
        <div className="w-full max-w-[1460px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2.5 lg:pt-5 lg:pb-3 xl:pt-6 xl:pb-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-2.5 lg:gap-3 select-none">
            <div className="relative flex items-center justify-center">
              {/* Stylized AK Monogram */}
              <svg
                className="w-8 h-7 lg:w-9 lg:h-8 transition-transform duration-300 group-hover:scale-105"
                viewBox="0 0 46 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Geometric A */}
                <polygon points="2,29 12,3 17,3 23,29 18,29 14.5,11 7.5,29" fill="white" />
                <polygon points="9,20 18.5,20 17.5,24 7.5,24" fill="#F5B04C" />
                {/* Geometric K */}
                <polygon points="24,3 29,3 29,29 24,29" fill="white" />
                <polygon points="29,15 39,3 44.5,3 33.5,16" fill="white" />
                <polygon points="29.5,16 33.5,13.5 45,29 39,29" fill="#F5B04C" />
              </svg>
            </div>
            <span className="text-white font-semibold text-base lg:text-lg tracking-tight">
              Ankit Kumar
            </span>
          </Link>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-7 xl:gap-10 text-xs lg:text-sm">
            {navLinks.map(({ id, text, to }) => {
              const active = isLinkActive(id, to);
              return (
                <Link
                  key={id}
                  to={to}
                  className={`relative py-1 flex flex-col items-center transition-colors duration-200 ${active ? "text-white font-medium" : "text-zinc-400 hover:text-white"
                    }`}
                >
                  <span>{text}</span>
                  {active && (
                    <span className="absolute -bottom-1.5 w-7 h-[2.5px] bg-[#F5B04C] rounded-full shadow-[0_0_10px_#F5B04C]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA Button & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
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
            </Link>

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

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#08080a]/95 backdrop-blur-md border-b border-white/10 px-6 pb-5 pt-2">
            <nav className="flex flex-col gap-3 text-sm">
              {navLinks.map(({ id, text, to }) => {
                const active = isLinkActive(id, to);
                return (
                  <Link
                    key={id}
                    to={to}
                    onClick={() => setIsMenuOpen(false)}
                    className={`py-2 px-3 rounded-lg transition-colors ${active
                        ? "text-[#F5B04C] bg-white/5 font-medium"
                        : "text-zinc-300 hover:text-white hover:bg-white/5"
                      }`}
                  >
                    {text}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
    </header>
  );
}
