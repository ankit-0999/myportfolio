import { Link } from "react-router";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaFacebook, FaTwitter } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { Download, Contact } from "lucide-react";
import { FlipWords } from "@/components/ui/flip-words";

const heroContent = {
  mission: "Turning Ideas Into Real Products",
  hireMe: () => "Let's Build Something Great!",
};

const heroRoles = [
  "Software Engineer.",
  "Mobile App Developer.",
  "AI / ML Enthusiast.",
  "System Design Engineer.",
  "DevOps Engineer.",
  "Cloud Engineer.",
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/ankit-0999",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/ankit-kumar-638bb5294",
    icon: FaLinkedin,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=100033137074223",
    icon: FaFacebook,
  },
  {
    name: "LeetCode",
    href: "https://leetcode.com/u/ankitku23/",
    icon: SiLeetcode,
  },
  {
    name: "Twitter",
    href: "https://x.com/ankit_prajapate",
    icon: FaTwitter,
  },
];

export default function Hero() {
  return (
      <div className="relative min-h-0 xl:min-h-screen w-full bg-[#08080a] text-white flex flex-col justify-between overflow-hidden selection:bg-[#F5B04C] selection:text-black">
        {/* Background Ambient Lighting, Sweeps & Subtle Dot Grid */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          {/* Top-right warm golden ambient corner glow (soft radial, no sharp edge) */}
          <div className="absolute -top-32 -right-28 w-[760px] h-[620px] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(245,176,76,0.2)_0%,_rgba(217,138,32,0.07)_42%,_transparent_72%)] blur-3xl" />

          {/* Bottom-right warm ambient glow behind portrait base */}
          <div className="absolute -bottom-24 right-[10%] w-[620px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(245,176,76,0.16)_0%,_rgba(217,138,32,0.05)_48%,_transparent_74%)] blur-3xl" />

          {/* Subtle golden dot matrix on far-left edge */}
          <div
            className="hidden sm:block absolute left-3 top-[92px] xl:top-[148px] w-[52px] h-[72px] opacity-30"
            style={{
              backgroundImage: "radial-gradient(#F5B04C 1.25px, transparent 1.25px)",
              backgroundSize: "13px 13px",
            }}
          />
        </div>

        {/* Hero Main Content */}
          <main className="relative z-10 w-full max-w-[1460px] mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 pt-20 pb-6 md:pt-16 md:pb-6 lg:pt-18 lg:pb-8 xl:pt-24 xl:pb-10">
            {/* Left Column: Text & Hero Content */}
            <div className="w-full md:w-[54%] lg:w-[53%] xl:w-[52%] flex flex-col justify-center z-20">
              {/* Hire Me Badge */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="mb-4 xl:mb-5 w-fit"
              >
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 px-3.5 py-1 xl:px-4 xl:py-1.5 rounded-full bg-[#131318]/90 border border-zinc-800/90 hover:border-[#F5B04C]/60 text-[11px] xl:text-xs text-zinc-200 font-medium backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-all duration-300"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10b981] shadow-[0_0_8px_#10b981]"></span>
                  </span>
                  <span className="group-hover:text-[#FFD37D] transition-colors">
                    {heroContent.hireMe()}
                  </span>
                </Link>
              </motion.div>

              {/* Heading */}
              <h1 className="text-[28px] sm:text-4xl md:text-[29px] lg:text-[38px] xl:text-[48px] 2xl:text-[52px] font-extrabold tracking-tight leading-[1.2] mb-3 xl:mb-4">
                <motion.span
                  initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="block text-white"
                >
                  Hello,
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
                  className="block text-white"
                >
                  This is{" "}
                  <span className="italic bg-gradient-to-r from-[#FFD37D] via-[#F5B04C] to-[#DF8E22] bg-clip-text text-transparent pr-0.5 drop-shadow-[0_2px_20px_rgba(245,176,76,0.18)]">
                    Ankit Kumar
                  </span>
                  , I&apos;m a
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
                  className="block text-white"
                >
                  Professional
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
                  className="relative block min-h-[1.28em]"
                >
                  <FlipWords
                    words={heroRoles}
                    duration={2800}
                    className="px-0 text-[#F5B04C] dark:text-[#F5B04C] drop-shadow-[0_2px_20px_rgba(245,176,76,0.2)]"
                  />
                </motion.span>
              </h1>

              {/* Mission Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.45, delay: 0.36, ease: "easeOut" }}
                className="text-zinc-400 text-sm md:text-[15px] lg:text-base xl:text-lg font-normal tracking-wide mb-5 md:mb-6 xl:mb-7"
              >
                {heroContent.mission}
              </motion.p>

              {/* Social Icons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.42, ease: "easeOut" }}
                className="flex items-center gap-4 md:gap-5 xl:gap-6 mb-6 md:mb-7 xl:mb-8"
              >
                {socialLinks.map(({ name, href, icon: Icon }, index) => (
                  <motion.a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.45 + index * 0.06 }}
                    className="text-[#F5B04C] hover:text-[#FFD37D] transition-all duration-200 hover:scale-115 hover:drop-shadow-[0_0_10px_rgba(245,176,76,0.45)]"
                  >
                    <Icon className="w-5 h-5 md:w-[22px] md:h-[22px] xl:w-6 xl:h-6" />
                  </motion.a>
                ))}
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.58, ease: "easeOut" }}
                className="flex flex-wrap items-center gap-3 sm:gap-4 xl:gap-5"
              >
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 lg:px-6 lg:py-3 xl:px-7 xl:py-3.5 rounded-full border border-[#F5B04C]/80 hover:border-[#F5B04C] bg-[#F5B04C]/[0.04] hover:bg-[#F5B04C]/15 text-white font-semibold text-[11px] lg:text-xs xl:text-sm tracking-wider uppercase transition-all duration-300 hover:shadow-[0_0_24px_rgba(245,176,76,0.28)]"
                >
                  <span>Contact Me</span>
                  <Contact className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-[#F5B04C] transition-transform duration-200 group-hover:scale-110" />
                </Link>

                <Link
                  to="/experience"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 lg:px-6 lg:py-3 xl:px-7 xl:py-3.5 rounded-full bg-gradient-to-r from-[#F7BC63] to-[#EE9E30] hover:from-[#FAD089] hover:to-[#F5B04C] text-[#0A0A0C] font-semibold text-[11px] lg:text-xs xl:text-sm tracking-wider uppercase transition-all duration-300 shadow-[0_0_26px_rgba(245,176,76,0.35)] hover:shadow-[0_0_36px_rgba(245,176,76,0.55)] transform hover:-translate-y-0.5"
                >
                  <span>Get Resume</span>
                  <Download className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-[#0A0A0C] transition-transform duration-200 group-hover:translate-y-0.5" />
                </Link>
              </motion.div>
            </div>

            {/* Right Column: Hero Portrait, Golden Gradient Disc & Orbital Rings */}
            <div className="w-full md:w-[46%] lg:w-[47%] xl:w-[48%] relative flex justify-center items-end mt-4 md:mt-0">
              {/* Concentric Orbital Rings + Golden Gradient Orb SVG */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 [mask-image:linear-gradient(to_bottom,black_66%,transparent_86%)]">
                <svg
                  className="w-[100%] max-w-[360px] sm:max-w-[430px] md:max-w-[420px] lg:max-w-[500px] xl:max-w-[580px] h-auto overflow-visible translate-y-2"
                  viewBox="0 0 640 640"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    {/* Golden sun/crescent gradient disc */}
                    <linearGradient id="goldenDiscGrad" x1="12%" y1="30%" x2="88%" y2="70%">
                      <stop offset="0%" stopColor="#F5B04C" stopOpacity="0.92" />
                      <stop offset="32%" stopColor="#C48324" stopOpacity="0.58" />
                      <stop offset="68%" stopColor="#422C10" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#08080a" stopOpacity="0.05" />
                    </linearGradient>


                    <linearGradient id="orbitRingGrad" x1="0%" y1="15%" x2="100%" y2="85%">
                      <stop offset="0%" stopColor="#F5B04C" stopOpacity="0.35" />
                      <stop offset="50%" stopColor="#F5B04C" stopOpacity="0.16" />
                      <stop offset="100%" stopColor="#F5B04C" stopOpacity="0.28" />
                    </linearGradient>

                    <filter id="dotGlow" x="-100%" y="-100%" width="300%" height="300%">
                      <feGaussianBlur stdDeviation="3.5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Outer faint orbital arc */}
                  <circle
                    cx="310"
                    cy="365"
                    r="258"
                    stroke="url(#orbitRingGrad)"
                    strokeWidth="1"
                  />

                  {/* Inner crisp ring framing the golden disc */}
                  <circle
                    cx="300"
                    cy="380"
                    r="186"
                    fill="url(#goldenDiscGrad)"
                    stroke="#F5B04C"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />

                  {/* Glowing stars orbiting the outer ring (cx=310, cy=365, r=258) */}
                  <g>
                    <animateTransform
                      attributeName="transform"
                      type="rotate"
                      from="0 310 365"
                      to="360 310 365"
                      dur="26s"
                      repeatCount="indefinite"
                    />

                    {/* Star 1 (upper-left arc) */}
                    <g transform="translate(127.6 182.6)" filter="url(#dotGlow)">
                      <circle r="4.5" fill="#FFD27D" />
                      <path
                        d="M0 -8 L1.6 -1.6 L8 0 L1.6 1.6 L0 8 L-1.6 1.6 L-8 0 L-1.6 -1.6 Z"
                        fill="#FFFBEB"
                        opacity="0.95"
                      />
                    </g>

                    {/* Star 2 (lower-right arc) */}
                    <g transform="translate(558 436.1)" filter="url(#dotGlow)">
                      <circle r="3.8" fill="#F5B04C" />
                      <path
                        d="M0 -6.5 L1.3 -1.3 L6.5 0 L1.3 1.3 L0 6.5 L-1.3 1.3 L-6.5 0 L-1.3 -1.3 Z"
                        fill="#FEF3C7"
                        opacity="0.9"
                      />
                    </g>

                    {/* Star 3 (upper-right arc accent) */}
                    <circle
                      cx="458"
                      cy="153.7"
                      r="2.6"
                      fill="#FFD27D"
                      filter="url(#dotGlow)"
                      opacity="0.85"
                    />
                  </g>

                  {/* Glowing stars counter-orbiting the inner ring (cx=300, cy=380, r=186) */}
                  <g>
                    <animateTransform
                      attributeName="transform"
                      type="rotate"
                      from="360 300 380"
                      to="0 300 380"
                      dur="20s"
                      repeatCount="indefinite"
                    />

                    {/* Inner Star 1 */}
                    <g transform="translate(442.5 260.4)" filter="url(#dotGlow)">
                      <circle r="3.2" fill="#FFD27D" />
                      <path
                        d="M0 -5.5 L1.1 -1.1 L5.5 0 L1.1 1.1 L0 5.5 L-1.1 1.1 L-5.5 0 L-1.1 -1.1 Z"
                        fill="#FFFBEB"
                        opacity="0.9"
                      />
                    </g>

                    {/* Inner Star 2 */}
                    <circle
                      cx="114"
                      cy="380"
                      r="2.4"
                      fill="#F5B04C"
                      filter="url(#dotGlow)"
                      opacity="0.8"
                    />
                  </g>
                </svg>
              </div>

              {/* Ankit Portrait Image — scaled to compensate for transparent side margins in 1672x941 PNG */}
              <div className="relative z-10 w-full max-w-[340px] sm:max-w-[400px] md:max-w-[410px] lg:max-w-[480px] xl:max-w-[550px] flex items-end justify-center overflow-visible">
                <img
                  src="/hero_img.png"
                  alt="Ankit Kumar"
                  width={1672}
                  height={941}
                  loading="eager"
                  className="w-[150%] sm:w-[156%] md:w-[156%] lg:w-[162%] xl:w-[168%] max-w-none h-auto -translate-x-[1.5%] object-contain select-none pointer-events-none drop-shadow-[0_14px_38px_rgba(0,0,0,0.9)] [mask-image:linear-gradient(to_bottom,black_86%,transparent_100%)]"
                />
              </div>
            </div>
          </main>
      </div>
      );
}
