import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Marquee } from "@/components/magicui/marquee";
import {
  Code2,
  Paintbrush,
  Database,
  Layout,
  Cpu,
  Cloud,
  Sparkles,
  Layers,
  GitBranch,
  Server,
  FileCode,
  Figma,
  Github,
  CloudCog,
  Hexagon ,
} from "lucide-react";
import { SiPycharm } from "react-icons/si";
import { FaDocker} from "react-icons/fa";
import { RiNextjsLine } from "react-icons/ri";
import {
  SiTypescript,
  SiTailwindcss,
  SiPostgresql,
  SiMongodb,
  SiGraphql,
  SiRedux,
  SiFirebase,
  SiVercel,
  SiVite,
  SiSocketdotio ,
  SiAnaconda ,

} from "react-icons/si";
import { BsFileEarmarkCode } from "react-icons/bs";
import { TbBrandVscode } from "react-icons/tb";

interface Skill {
  name: string;
  icon: React.ReactNode;
}

interface SkillCategory {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  color: string;
  skills: Skill[];
}

interface SkillCardProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  skills: Skill[];
  color: string;
  isDark: boolean;
}

const SkillCard = ({
  icon: Icon,
  title,
  skills,
  color,
  index,
}: Omit<SkillCardProps, "isDark"> & { index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
    className="h-full"
  >
    <Card className="group relative h-full overflow-hidden bg-[#121217]/90 border-white/[0.07] hover:border-[#F5B04C]/40 hover:scale-[1.015] transition-all duration-300 hover:shadow-[0_12px_36px_rgba(245,176,76,0.08)]">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F5B04C]/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <CardContent className="p-6 relative z-10">
        <div className="flex items-center gap-4 mb-5">
          <div
            className={`p-3 rounded-xl bg-white/[0.04] border border-white/[0.06] ${color} group-hover:scale-110 transition-transform duration-300`}
          >
            <Icon className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-white">{title}</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, idx) => (
            <Badge
              key={idx}
              variant="outline"
              className="group/badge relative bg-[#18181f] hover:bg-[#1f1f28] text-zinc-200 border-white/[0.08] hover:border-[#F5B04C]/40 flex items-center gap-2 py-1.5 px-3 transition-all duration-300"
            >
              <span className="transform group-hover/badge:scale-110 transition-transform duration-300">
                {skill.icon}
              </span>
              <span className="font-medium text-xs sm:text-sm">{skill.name}</span>
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  </motion.div>
);

const SkillsSection = () => {
  const skillCategories: SkillCategory[] = [
    {
      icon: Code2,
      title: "Frontend Development",
      color: "text-blue-400",
      skills: [
        {
          name: "React",
          icon: <FileCode className="w-4 h-4 text-[#61DAFB]" />,
        },
        {
          name: "Next.js",
          icon: <RiNextjsLine className="w-4 h-4 text-white" />,
        },
        {
          name: "TypeScript",
          icon: <SiTypescript className="w-4 h-4 text-[#3178C6]" />,
        },
        {
          name: "Tailwind CSS",
          icon: <SiTailwindcss className="w-4 h-4 text-[#38B2AC]" />,
        },
        {
          name: "HTML5",
          icon: <BsFileEarmarkCode className="w-4 h-4 text-[#E34F26]" />,
        },
        {
          name: "CSS3",
          icon: <BsFileEarmarkCode className="w-4 h-4 text-[#1572B6]" />,
        },
      ],
    },
    {
      icon: Database,
      title: "Backend Development",
      color: "text-green-400",
      skills: [
        {
          name: "Node.js",
          icon: <Server className="w-4 h-4 text-[#339933]" />,
        },
        {
          name: "JavaScript",
          icon: <FileCode className="w-4 h-4 text-[#3776AB]" />,
        },
        {
          name: "MySQL",
          icon: <SiPostgresql className="w-4 h-4 text-[#336791]" />,
        },
        {
          name: "MongoDB",
          icon: <SiMongodb className="w-4 h-4 text-[#47A248]" />,
        },
        {
          name: "REST APIs",
          icon: <Server className="w-4 h-4 text-[#FF6C37]" />,
        },
        {
          name: "Express JS",
          icon: <Hexagon className="w-4 h-4 text-[#E10098]" />,
        },
        {
          name: "WebSocket",
          icon: <SiSocketdotio className="w-4 h-4 text-[#e1b800]" />,
        },
      ],
    },
    {
      icon: Layout,
      title: "UI/UX Design",
      color: "text-purple-400",
      skills: [
        { name: "Figma", icon: <Figma className="w-4 h-4 text-[#F24E1E]" /> },
        {
          name: "Responsive Design",
          icon: <Layout className="w-4 h-4 text-[#38B2AC]" />,
        },
      ],
    },
    {
      icon: Cloud,
      title: "Cloud",
      color: "text-orange-400",
      skills: [
        { name: "AWS", icon: <CloudCog className="w-4 h-4 text-[#FF9900]" /> },
        {
          name: "Docker",
          icon: <FaDocker className="w-4 h-4 text-[#2496ED]" />,
        },
        { name: "Git", icon: <Github className="w-4 h-4 text-[#F05032]" /> },
      ],
    },
    {
      icon: Cpu,
      title: "Tools & Technologies",
      color: "text-pink-400",
      skills: [
        {
          name: "VS Code",
          icon: <TbBrandVscode className="w-4 h-4 text-[#007ACC]" />,
        },
        { name: "Redux", icon: <SiRedux className="w-4 h-4 text-[#764ABC]" /> },
        {
          name: "Git & GitHub",
          icon: <GitBranch className="w-4 h-4 text-[#F05032]" />,
        },
        { name: "Vercel", icon: <SiVercel className="w-4 h-4 text-white" /> },
        { name: "Andaconda", icon: <SiAnaconda className="w-4 h-4 text-[#8dff64]" /> },
        { name: "PyCharm", icon: <SiPycharm className="w-4 h-4 text-[#61DAFB]" /> },
        {name:"Figma", icon:<Figma className="w-4 h-4 text-[#F24E1E]" />},
      ],
    },
    {
      icon: Paintbrush,
      title: "Creative Skills",
      color: "text-yellow-400",
      skills: [
        {
          name: "UI Animation",
          icon: <Sparkles className="w-4 h-4 text-[#FF4081]" />,
        },
        {
          name: "SVG Animation",
          icon: <Sparkles className="w-4 h-4 text-[#00C853]" />,
        },
        {
          name: "3D Modeling",
          icon: <Layers className="w-4 h-4 text-[#7C4DFF]" />,
        },
        {
          name: "Motion Graphics",
          icon: <Sparkles className="w-4 h-4 text-[#FF6D00]" />,
        },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="relative py-20 lg:py-24 bg-[#08080a] text-white scroll-mt-16 overflow-hidden"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5B04C]/25 to-transparent" />

      <div className="w-full max-w-[1460px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#141419] border border-[#F5B04C]/30 mb-4">
            <span className="text-[11px] font-semibold tracking-widest uppercase text-[#F5B04C]">
              Technologies I work with
            </span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#F5B04C] animate-pulse" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            My{" "}
            <span className="italic bg-gradient-to-r from-[#FFD37D] via-[#F5B04C] to-[#DF8E22] bg-clip-text text-transparent pr-1">
              Tech Stack
            </span>
          </h2>
        </motion.div>
      </div>

      <div className="relative w-full overflow-hidden py-4 mb-10">
        <div className="w-full bg-white/[0.02] backdrop-blur-lg border-y border-white/[0.06]">
          <div className="relative">
            <Marquee
              pauseOnHover
              className="[--duration:25s] py-5"
              repeat={3}
            >
              <div className="flex items-center gap-6 px-4">
                <div className="p-3.5 rounded-xl bg-[#121217] border border-white/[0.07] hover:border-[#F5B04C]/40 transform hover:scale-110 transition-all duration-300">
                  <FileCode className="w-7 h-7 text-[#61DAFB]" />
                </div>
                <div className="p-3.5 rounded-xl bg-[#121217] border border-white/[0.07] hover:border-[#F5B04C]/40 transform hover:scale-110 transition-all duration-300">
                  <RiNextjsLine className="w-7 h-7 text-white" />
                </div>
                <div className="p-3.5 rounded-xl bg-[#121217] border border-white/[0.07] hover:border-[#F5B04C]/40 transform hover:scale-110 transition-all duration-300">
                  <SiTypescript className="w-7 h-7 text-[#3178C6]" />
                </div>
                <div className="p-3.5 rounded-xl bg-[#121217] border border-white/[0.07] hover:border-[#F5B04C]/40 transform hover:scale-110 transition-all duration-300">
                  <SiTailwindcss className="w-7 h-7 text-[#38B2AC]" />
                </div>
                <div className="p-3.5 rounded-xl bg-[#121217] border border-white/[0.07] hover:border-[#F5B04C]/40 transform hover:scale-110 transition-all duration-300">
                  <Server className="w-7 h-7 text-[#339933]" />
                </div>
                <div className="p-3.5 rounded-xl bg-[#121217] border border-white/[0.07] hover:border-[#F5B04C]/40 transform hover:scale-110 transition-all duration-300">
                  <SiPostgresql className="w-7 h-7 text-[#336791]" />
                </div>
                <div className="p-3.5 rounded-xl bg-[#121217] border border-white/[0.07] hover:border-[#F5B04C]/40 transform hover:scale-110 transition-all duration-300">
                  <SiMongodb className="w-7 h-7 text-[#47A248]" />
                </div>
                <div className="p-3.5 rounded-xl bg-[#121217] border border-white/[0.07] hover:border-[#F5B04C]/40 transform hover:scale-110 transition-all duration-300">
                  <SiGraphql className="w-7 h-7 text-[#E10098]" />
                </div>
                <div className="p-3.5 rounded-xl bg-[#121217] border border-white/[0.07] hover:border-[#F5B04C]/40 transform hover:scale-110 transition-all duration-300">
                  <Figma className="w-7 h-7 text-[#F24E1E]" />
                </div>
                <div className="p-3.5 rounded-xl bg-[#121217] border border-white/[0.07] hover:border-[#F5B04C]/40 transform hover:scale-110 transition-all duration-300">
                  <Layout className="w-7 h-7 text-[#38B2AC]" />
                </div>
                <div className="p-3.5 rounded-xl bg-[#121217] border border-white/[0.07] hover:border-[#F5B04C]/40 transform hover:scale-110 transition-all duration-300">
                  <CloudCog className="w-7 h-7 text-[#FF9900]" />
                </div>
                <div className="p-3.5 rounded-xl bg-[#121217] border border-white/[0.07] hover:border-[#F5B04C]/40 transform hover:scale-110 transition-all duration-300">
                  <FaDocker className="w-7 h-7 text-[#2496ED]" />
                </div>
                <div className="p-3.5 rounded-xl bg-[#121217] border border-white/[0.07] hover:border-[#F5B04C]/40 transform hover:scale-110 transition-all duration-300">
                  <TbBrandVscode className="w-7 h-7 text-[#007ACC]" />
                </div>
                <div className="p-3.5 rounded-xl bg-[#121217] border border-white/[0.07] hover:border-[#F5B04C]/40 transform hover:scale-110 transition-all duration-300">
                  <SiRedux className="w-7 h-7 text-[#764ABC]" />
                </div>
                <div className="p-3.5 rounded-xl bg-[#121217] border border-white/[0.07] hover:border-[#F5B04C]/40 transform hover:scale-110 transition-all duration-300">
                  <SiFirebase className="w-7 h-7 text-[#FFCA28]" />
                </div>
                <div className="p-3.5 rounded-xl bg-[#121217] border border-white/[0.07] hover:border-[#F5B04C]/40 transform hover:scale-110 transition-all duration-300">
                  <SiVite className="w-7 h-7 text-[#646CFF]" />
                </div>
              </div>
            </Marquee>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#08080a] via-[#08080a]/90 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#08080a] via-[#08080a]/90 to-transparent z-10" />
      </div>

      <div className="w-full max-w-[1460px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={index}
              index={index}
              icon={category.icon}
              title={category.title}
              skills={category.skills}
              color={category.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
