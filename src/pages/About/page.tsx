import { motion } from "framer-motion";
import { Code2, Cpu, Cloud, Award, Sparkles, ArrowUpRight } from "lucide-react";
import HeroImg from "../../assets/hero.jpg";
import OlovaLogo from "../../assets/olova.png";

const capabilities = [
  {
    icon: Code2,
    title: "Full-Stack Engineering",
    description:
      "End-to-end web apps with React, Next.js, Node.js, Express, MongoDB, and SQL.",
  },
  {
    icon: Cpu,
    title: "AI / ML & Automation",
    description:
      "Integrating intelligent models and data-driven automation into real products.",
  },
  {
    icon: Cloud,
    title: "Cloud & System Design",
    description:
      "Designing scalable APIs, Dockerized services, and reliable cloud deployments.",
  },
];

const quickHighlights = [
  { value: "2+", label: "Years Experience" },
  { value: "15+", label: "Projects Built" },
  { value: "4+", label: "Hackathon Wins" },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 lg:py-28 bg-[#0b0b0f] text-white overflow-hidden scroll-mt-16"
    >
      {/* Subtle Ambient Background Glow */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute -top-24 left-[8%] w-[520px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(245,176,76,0.1)_0%,_transparent_70%)] blur-3xl" />
        <div className="absolute bottom-0 right-[6%] w-[460px] h-[360px] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(245,176,76,0.08)_0%,_transparent_72%)] blur-3xl" />
      </div>

      {/* Top Subtle Hairline Divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5B04C]/25 to-transparent" />

      <div className="relative z-10 w-full max-w-[1460px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12 lg:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#141419] border border-[#F5B04C]/30 text-[11px] font-semibold tracking-widest uppercase text-[#F5B04C] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
            Developer, Designer,{" "}
            <span className="italic bg-gradient-to-r from-[#FFD37D] via-[#F5B04C] to-[#DF8E22] bg-clip-text text-transparent pr-1">
              Creator &amp; Innovator
            </span>
          </h2>
        </motion.div>

        {/* Main 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Visual Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl p-2 bg-gradient-to-b from-[#F5B04C]/25 via-zinc-800/40 to-transparent border border-white/[0.06] shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              <div className="relative overflow-hidden rounded-xl bg-[#121217]">
                <img
                  src={HeroImg}
                  alt="Ankit Kumar workspace preview"
                  width={1207}
                  height={929}
                  className="w-full h-auto object-cover aspect-[4/3] transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08080a]/90 via-transparent to-transparent pointer-events-none" />

                {/* Bottom Overlay Info Bar */}
                <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#08080a]/85 backdrop-blur-md border border-[#F5B04C]/35 text-xs font-medium text-zinc-100">
                    <Award className="w-3.5 h-3.5 text-[#F5B04C]" />
                    <span>Hackathon 3rd Runner-Up</span>
                  </div>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F5B04C] text-[#08080a] text-xs font-semibold hover:bg-[#FFD37D] transition-colors"
                  >
                    <span>See Work</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Stats Row */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              {quickHighlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-[#121217]/90 border border-white/[0.06] px-4 py-3 text-center hover:border-[#F5B04C]/35 transition-colors"
                >
                  <div className="text-xl sm:text-2xl font-bold text-[#F5B04C]">
                    {item.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-zinc-400 mt-0.5">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Narrative & Capabilities Column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-4 text-zinc-300 text-base sm:text-[17px] leading-relaxed">
              <p>
                I&apos;m <span className="text-white font-semibold">Ankit Kumar</span>, a
                passionate Full-Stack Developer, AI/ML Enthusiast, and Cloud Enthusiast.
                With expertise across modern frontend and backend systems, scalable
                architectures, and machine learning, I love solving complex problems and
                building efficient, real-world products.
              </p>
              <p className="text-zinc-400">
                My focus is on crafting fast, accessible, and reliable software
                experiences. Currently, I am exploring applied AI/ML to integrate
                intelligent automation and data-driven decision-making into modern web
                applications.
              </p>
            </div>

            {/* Capability Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
              {capabilities.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="group rounded-xl bg-[#121217]/90 border border-white/[0.07] hover:border-[#F5B04C]/40 p-4 transition-all duration-300"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#F5B04C]/10 border border-[#F5B04C]/25 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <Icon className="w-4 h-4 text-[#F5B04C]" />
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-1">{title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{description}</p>
                </div>
              ))}
            </div>

            {/* EcoCode AI Highlight Quote */}
            <blockquote className="rounded-xl bg-[#121217]/95 border border-white/[0.06] border-l-4 border-l-[#F5B04C] p-5 space-y-3">
              <p className="text-sm sm:text-[15px] text-zinc-300 leading-relaxed">
                &ldquo;As a hackathon runner-up, I built{" "}
                <span className="text-[#FFD37D] font-medium">EcoCode AI</span>, a web
                application integrating an AI model to analyze carbon emissions and
                optimize complex code for efficiency—merging AI with real-world
                problem-solving.&rdquo;
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <cite className="not-italic text-sm font-semibold text-white">
                  Ankit Kumar
                </cite>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.07] text-xs text-zinc-300">
                  <img
                    className="h-4 w-auto"
                    src={OlovaLogo}
                    alt="EcoCode AI Logo"
                  />
                  <span>EcoCode AI</span>
                </div>
              </div>
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
