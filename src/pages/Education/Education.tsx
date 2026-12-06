import { useState } from "react";
import { Award, Calendar, BookOpen, Trophy } from "lucide-react";
import { motion } from "motion/react";

const educationData = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    school: "Gandhi Institute for Technology (Autonomous College), Bhubaneswar",
    mascot: "🎓",
    year: "2022-2026",
    achievements: ["Current CGPA: 8.1", "Computer Science & Engineering"],
    skills: [
      "Software Development",
      "Data Structures",
      "Algorithms",
      "Web Development",
      "Database Management",
      "Problem Solving",
    ],
    description:
      "Pursuing a comprehensive B.Tech degree with focus on software engineering principles, advanced programming concepts, and practical application development.",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    school: "Inter Astariya Praveshika vidyalaya Shakurabad",
    mascot: "📘",
    year: "2019-2021",
    achievements: ["Marks: 76.59%", "Stream: Science"],
    skills: ["Mathematics", "Physics", "Chemistry", "Hindi", "English"],
    description:
      "Focused on core science subjects with emphasis on practical laboratory work and scientific research methodologies.",
  },
  {
    degree: "Matriculation (10th Grade) Certificate",
    school: "Inter Astariya Praveshika vidyalaya Shakurabad",
    mascot: "📗",
    year: "2018-2019",
    achievements: ["Marks: 77.034%", "Stream: Science"],
    skills: [
      "Mathematics",
      "Science",
      "Social Science",
      "Hindi",
      "English",
      "Sanskrit",
    ],
    description:
      "Developed strong analytical and critical thinking skills through comprehensive study of humanities and social sciences.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

const EducationSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="education"
      className="relative py-20 lg:py-24 bg-[#0b0b0f] text-white scroll-mt-16 overflow-hidden"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5B04C]/25 to-transparent" />

      <div className="w-full max-w-[1460px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#141419] border border-[#F5B04C]/30 text-[11px] font-semibold tracking-widest uppercase text-[#F5B04C] mb-4">
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            Educational{" "}
            <span className="italic bg-gradient-to-r from-[#FFD37D] via-[#F5B04C] to-[#DF8E22] bg-clip-text text-transparent pr-1">
              Journey
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-400">
            Discover how academic excellence shapes innovative thinking and
            professional growth.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className={`relative border rounded-2xl p-6 sm:p-7 transition-all duration-300 bg-[#121217]/90 backdrop-blur-lg ${
                hoveredIndex === index
                  ? "border-[#F5B04C]/60 -translate-y-1 shadow-[0_14px_36px_rgba(245,176,76,0.1)]"
                  : "border-white/[0.07]"
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="space-y-5">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{edu.mascot}</span>
                    <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                  </div>
                  <p className="text-sm sm:text-base flex items-start gap-2 text-zinc-300">
                    <BookOpen className="w-4 h-4 text-[#F5B04C] mt-1 shrink-0" />
                    <span>{edu.school}</span>
                  </p>
                  <p className="flex items-center gap-2 text-xs sm:text-sm text-zinc-400">
                    <Calendar className="w-4 h-4 text-[#F5B04C]/80" />
                    <span>{edu.year}</span>
                  </p>
                </div>

                <p className="text-sm italic border-l-2 border-[#F5B04C] pl-3 text-zinc-300 leading-relaxed">
                  {edu.description}
                </p>

                <div className="space-y-2.5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider flex items-center gap-2 text-zinc-200">
                    <Trophy className="w-4 h-4 text-[#F5B04C]" />
                    <span>Key Achievements</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {edu.achievements.map((achievement, i) => (
                      <div
                        key={i}
                        className="px-3 py-1 rounded-full bg-[#F5B04C]/10 border border-[#F5B04C]/25 text-[#FFD37D] flex items-center gap-1.5 text-xs font-medium"
                      >
                        <Award className="w-3.5 h-3.5" />
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {edu.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 text-xs rounded-md bg-white/[0.04] border border-white/[0.06] text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;
