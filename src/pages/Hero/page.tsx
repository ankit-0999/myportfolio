import { Link } from "react-router";

const clientAvatars = [
  { id: "c1", bg: "from-amber-400/25 to-zinc-800", accent: "#F5B04C" },
  { id: "c2", bg: "from-zinc-700 to-zinc-900", accent: "#E4E4E7" },
  { id: "c3", bg: "from-orange-400/25 to-zinc-800", accent: "#FBBF24" },
];

export default function Hero() {
  const handleWatchIntro = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#08080a] text-white flex flex-col justify-between overflow-hidden selection:bg-[#F5B04C] selection:text-black">
      {/* Background Ambient Lighting, Sweeps & Subtle Dot Grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Top-right warm golden diagonal corner glow */}
        <div className="absolute -top-28 -right-24 w-[620px] h-[520px] bg-[radial-gradient(ellipse_at_top_right,_rgba(245,176,76,0.22)_0%,_rgba(217,138,32,0.08)_42%,_transparent_72%)] blur-2xl" />

        {/* Subtle diagonal light beam sweeping from top-right */}
        <div className="absolute -top-12 right-[-60px] w-[720px] h-[360px] bg-gradient-to-bl from-[#F5B04C]/[0.12] via-[#F5B04C]/[0.03] to-transparent -rotate-[24deg] [mask-image:linear-gradient(to_left,black_25%,transparent_90%)]" />

        {/* Bottom-right warm ambient glow behind portrait base */}
        <div className="absolute -bottom-24 right-[14%] w-[560px] h-[380px] bg-[radial-gradient(ellipse_at_center,_rgba(245,176,76,0.18)_0%,_rgba(217,138,32,0.06)_48%,_transparent_75%)] blur-3xl" />

        {/* Subtle golden dot matrix on far-left edge */}
        <div
          className="hidden sm:block absolute left-3 top-[148px] w-[52px] h-[72px] opacity-30"
          style={{
            backgroundImage: "radial-gradient(#F5B04C 1.25px, transparent 1.25px)",
            backgroundSize: "13px 13px",
          }}
        />

        {/* Smooth bottom transition into the About section */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-[#090f1c]/70" />
      </div>

      {/* Hero Main Content */}
      <main className="relative z-10 w-full max-w-[1460px] mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col lg:flex-row items-center justify-between pt-28 pb-0 lg:pt-24">
        {/* Left Column: Text & Hero Content */}
        <div className="w-full lg:w-[52%] flex flex-col justify-center pb-10 lg:pb-14 z-20">
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#131318]/90 border border-zinc-800/90 text-xs text-zinc-300 font-medium mb-7 w-fit backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10b981] shadow-[0_0_8px_#10b981]"></span>
            </span>
            <span>Available for new projects</span>
          </div>

          {/* Heading */}
          <div className="mb-5">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-light text-zinc-300 tracking-tight leading-tight">
              Hello, I&apos;m
            </h2>
            <h1 className="text-5xl sm:text-6xl lg:text-[74px] font-extrabold tracking-[-0.03em] leading-[1.05] mt-1.5">
              <span className="text-white">Ankit </span>
              <span className="italic bg-gradient-to-r from-[#FFD37D] via-[#F5B04C] to-[#DF8E22] bg-clip-text text-transparent pr-2 drop-shadow-[0_2px_24px_rgba(245,176,76,0.18)]">
                Kumar
              </span>
            </h1>
          </div>

          {/* Subtitle */}
          <p className="text-zinc-400 text-base sm:text-lg lg:text-[19px] font-normal leading-relaxed max-w-lg mb-9">
            A Passionate <span className="text-zinc-200 font-medium">Software Developer</span>
            <br />
            building modern web experiences.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-5 sm:gap-6 mb-12 lg:mb-14">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#F7BC63] to-[#EE9E30] hover:from-[#FAD089] hover:to-[#F5B04C] text-[#0A0A0C] font-semibold text-sm transition-all duration-300 shadow-[0_0_26px_rgba(245,176,76,0.35)] hover:shadow-[0_0_36px_rgba(245,176,76,0.55)] transform hover:-translate-y-0.5"
            >
              <span>View My Work</span>
              <svg
                className="w-4 h-4 text-[#0A0A0C] transition-transform duration-200 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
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
              onClick={handleWatchIntro}
              className="inline-flex items-center gap-3 group cursor-pointer"
            >
              <div className="w-11 h-11 rounded-full bg-[#141419] border border-zinc-700/80 group-hover:border-[#F5B04C]/70 flex items-center justify-center transition-all duration-300 group-hover:shadow-[0_0_18px_rgba(245,176,76,0.32)]">
                <svg
                  className="w-3.5 h-3.5 fill-[#F5B04C] ml-0.5 group-hover:scale-110 transition-transform duration-200"
                  viewBox="0 0 24 24"
                >
                  <polygon points="6,4 20,12 6,20" />
                </svg>
              </div>
              <span className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">
                Watch Intro
              </span>
            </button>
          </div>

          {/* Stats & Avatars Row */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-7 pt-6 border-t border-zinc-800/60 w-fit">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                2+
              </div>
              <div className="text-xs text-zinc-400 font-normal mt-0.5">
                Years Experience
              </div>
            </div>

            <div className="hidden sm:block h-9 w-px bg-zinc-800/80" />

            <div>
              <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                15+
              </div>
              <div className="text-xs text-zinc-400 font-normal mt-0.5">
                Projects Completed
              </div>
            </div>

            <div className="hidden sm:block h-9 w-px bg-zinc-800/80" />

            <div>
              <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                100%
              </div>
              <div className="text-xs text-zinc-400 font-normal mt-0.5">
                Client Satisfaction
              </div>
            </div>

            <div className="hidden sm:block h-9 w-px bg-zinc-800/80" />

            {/* Avatars Stack */}
            <div className="flex items-center">
              <div className="flex -space-x-2.5">
                {clientAvatars.map((avatar) => (
                  <div
                    key={avatar.id}
                    className={`w-[34px] h-[34px] rounded-full bg-gradient-to-b ${avatar.bg} ring-2 ring-[#08080a] flex items-center justify-center overflow-hidden`}
                  >
                    <svg
                      className="w-5 h-5 translate-y-1 opacity-90"
                      viewBox="0 0 24 24"
                      fill={avatar.accent}
                    >
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
                    </svg>
                  </div>
                ))}
                <div className="w-[34px] h-[34px] rounded-full bg-[#141418] border border-[#F5B04C]/70 ring-2 ring-[#08080a] flex items-center justify-center text-[11px] font-semibold text-[#F5B04C]">
                  +50
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Portrait, Golden Gradient Disc & Orbital Rings */}
        <div className="w-full lg:w-[48%] relative self-end flex justify-center items-end mt-4 lg:mt-0 min-h-[420px] sm:min-h-[500px] lg:min-h-[600px]">
          {/* Concentric Orbital Rings + Golden Gradient Orb SVG */}
          <div className="absolute inset-0 flex items-end justify-center pointer-events-none z-0">
            <svg
              className="w-[105%] sm:w-[100%] max-w-[600px] h-auto overflow-visible -translate-y-2 lg:-translate-y-5"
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

                {/* Subtle outer ring fade */}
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

              {/* Glowing orbital dot (upper-left arc) */}
              <circle
                cx="127"
                cy="184"
                r="4.5"
                fill="#FFD27D"
                filter="url(#dotGlow)"
              />

              {/* Glowing orbital dot (lower-right arc) */}
              <circle
                cx="558"
                cy="435"
                r="3.8"
                fill="#F5B04C"
                filter="url(#dotGlow)"
              />
            </svg>
          </div>

          {/* Ankit Portrait Image — scaled to compensate for transparent side margins in 1672x941 PNG */}
          <div className="relative z-10 w-full max-w-[460px] sm:max-w-[520px] lg:max-w-[560px] flex items-end justify-center overflow-visible">
            <img
              src="/hero_img.png"
              alt="Ankit Kumar"
              width={1672}
              height={941}
              loading="eager"
              className="w-[155%] sm:w-[162%] lg:w-[168%] max-w-none h-auto -translate-x-[1.5%] -translate-y-6 sm:-translate-y-8 lg:-translate-y-12 object-contain select-none pointer-events-none drop-shadow-[0_14px_38px_rgba(0,0,0,0.9)] [mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)]"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
