import { motion } from "motion/react";
import { Marquee } from "@/components/magicui/marquee";
import { Layout, Server, FileCode, Figma, CloudCog } from "lucide-react";
import { FaDocker, FaAws } from "react-icons/fa";
import { RiNextjsLine } from "react-icons/ri";
import {
  SiTypescript,
  SiTailwindcss,
  SiPostgresql,
  SiMongodb,
  SiGraphql,
  SiRedux,
  SiFirebase,
  SiVite,
  SiPython,
  SiDotnet,
  SiRedis,
  SiAmazons3,
  SiApachekafka,
  SiNginx,
  SiKubernetes,
  SiGithubactions,
  SiTerraform,
  SiPrometheus,
  SiPytest,
  SiK6,
  SiSonarqube,
  SiSentry,
  SiOpentelemetry,
  SiGit,
  SiJenkins,
  SiPostman,
} from "react-icons/si";
import { TbBrandVscode } from "react-icons/tb";

interface ArchitectureItem {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}

interface ArchitecturePillar {
  title: string;
  items: ArchitectureItem[];
  columns?: 1 | 2 | 3;
  note?: string;
  concepts?: string[];
}

const architecturePillars: ArchitecturePillar[] = [
  {
    title: "1. Backend Core",
    columns: 1,
    items: [
      {
        title: "Python + FastAPI",
        subtitle: "REST APIs, async programming, Pydantic, SQLAlchemy, Alembic",
        icon: <SiPython className="w-5 h-5 text-[#3776AB]" />,
      },
      {
        title: "C# + ASP.NET Core",
        subtitle: "Enterprise backend, Web APIs, dependency injection",
        icon: <SiDotnet className="w-5 h-5 text-[#A78BFA]" />,
      },
    ],
    note: "Primary focus on Python + FastAPI, with C# + ASP.NET Core as additional enterprise backend expertise.",
  },
  {
    title: "2. Database & Data Layer",
    columns: 2,
    items: [
      {
        title: "PostgreSQL",
        subtitle: "Primary relational DB",
        icon: <SiPostgresql className="w-5 h-5 text-[#60A5FA]" />,
      },
      {
        title: "Redis",
        subtitle: "Caching, sessions, rate limits",
        icon: <SiRedis className="w-5 h-5 text-[#EF4444]" />,
      },
      {
        title: "MongoDB",
        subtitle: "Document-based data",
        icon: <SiMongodb className="w-5 h-5 text-[#47A248]" />,
      },
      {
        title: "S3 / Object Storage",
        subtitle: "Images, files, uploads",
        icon: <SiAmazons3 className="w-5 h-5 text-[#F59E0B]" />,
      },
    ],
    concepts: [
      "Indexing",
      "Query Plans",
      "Transactions",
      "Connection Pooling",
      "Migrations",
      "Replication",
    ],
  },
  {
    title: "3. System Design & Scalability",
    columns: 1,
    items: [
      {
        title: "Kafka / RabbitMQ",
        subtitle: "Background jobs, event-driven architecture, async processing",
        icon: <SiApachekafka className="w-5 h-5 text-white" />,
      },
      {
        title: "Nginx / Load Balancer",
        subtitle: "Traffic distribution, reverse proxy, TLS termination",
        icon: <SiNginx className="w-5 h-5 text-[#10B981]" />,
      },
      {
        title: "Docker + Kubernetes",
        subtitle: "Containerization, orchestration, auto-scaling",
        icon: <SiKubernetes className="w-5 h-5 text-[#326CE5]" />,
      },
    ],
    concepts: [
      "Horizontal Scaling",
      "Microservices vs Monolith",
      "Sharding & Replication",
      "Idempotency",
      "Distributed Locking",
      "Eventual Consistency",
    ],
  },
  {
    title: "4. DevOps & Cloud",
    columns: 2,
    items: [
      {
        title: "AWS",
        subtitle: "EC2, ECS, RDS, S3, SQS",
        icon: <FaAws className="w-5 h-5 text-[#FF9900]" />,
      },
      {
        title: "CI/CD",
        subtitle: "GitHub Actions",
        icon: <SiGithubactions className="w-5 h-5 text-[#60A5FA]" />,
      },
      {
        title: "Terraform",
        subtitle: "Infrastructure as Code",
        icon: <SiTerraform className="w-5 h-5 text-[#844FBA]" />,
      },
      {
        title: "Monitoring",
        subtitle: "Prometheus, Grafana",
        icon: <SiPrometheus className="w-5 h-5 text-[#E6522C]" />,
      },
      {
        title: "Git & GitHub",
        subtitle: "Version control, branching, PR",
        icon: <SiGit className="w-5 h-5 text-[#F05032]" />,
      },
      {
        title: "Jenkins",
        subtitle: "Build automation, CI/CD pipelines",
        icon: <SiJenkins className="w-5 h-5 text-[#D24939]" />,
      },
    ],
    concepts: [
      "Linux",
      "Shell Scripting",
      "Environment Management",
      "Secrets Management",
      "Cloud Networking",
    ],
  },
  {
    title: "5. Testing & Code Quality",
    columns: 3,
    items: [
      {
        title: "Pytest",
        subtitle: "Unit and integration testing",
        icon: <SiPytest className="w-5 h-5 text-[#38BDF8]" />,
      },
      {
        title: "Postman",
        subtitle: "API testing & collections",
        icon: <SiPostman className="w-5 h-5 text-[#FF6C37]" />,
      },
      {
        title: "Locust / k6",
        subtitle: "Load & performance testing",
        icon: <SiK6 className="w-5 h-5 text-[#A78BFA]" />,
      },
      {
        title: "SonarQube",
        subtitle: "Code quality",
        icon: <SiSonarqube className="w-5 h-5 text-[#4E9BCD]" />,
      },
      {
        title: "Sentry",
        subtitle: "Error tracking",
        icon: <SiSentry className="w-5 h-5 text-[#FB4226]" />,
      },
      {
        title: "OpenTelemetry",
        subtitle: "Distributed tracing",
        icon: <SiOpentelemetry className="w-5 h-5 text-[#F5B04C]" />,
      },
    ],
  },
];

const SkillsSection = () => {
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
            Production Ready{" "}
            <span className="italic bg-gradient-to-r from-[#FFD37D] via-[#F5B04C] to-[#DF8E22] bg-clip-text text-transparent pr-1">
              Tech Stack
            </span>
          </h2>
        </motion.div>
      </div>

      <div className="relative w-full overflow-hidden py-4 mb-12">
        <div className="w-full bg-white/[0.02] backdrop-blur-lg border-y border-white/[0.06]">
          <div className="relative">
            <Marquee pauseOnHover className="[--duration:25s] py-5" repeat={3}>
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {architecturePillars.map((pillar, index) => {
            const isFullWidth = pillar.columns === 3;
            const itemsGridClass =
              pillar.columns === 3
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              : pillar.columns === 2
                ? "grid grid-cols-1 sm:grid-cols-2 gap-5"
                : "space-y-4";

            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
                className={isFullWidth ? "lg:col-span-2" : ""}
              >
                <div className="h-full rounded-2xl border border-white/[0.08] hover:border-[#F5B04C]/40 bg-[#111116]/95 p-6 sm:p-7 transition-all duration-300 shadow-[0_14px_40px_rgba(0,0,0,0.4)] flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-6 flex items-center gap-2">
                      <span className="w-1.5 h-5 rounded-full bg-[#F5B04C]" />
                      <span>{pillar.title}</span>
                    </h3>

                    <div className={itemsGridClass}>
                      {pillar.items.map((item) => (
                        <div
                          key={item.title}
                          className="flex items-start gap-3.5 group"
                        >
                          <div className="w-11 h-11 rounded-full bg-[#181820] border border-white/10 group-hover:border-[#F5B04C]/45 flex items-center justify-center shrink-0 transition-colors">
                            {item.icon}
                          </div>
                          <div>
                            <div className="text-sm sm:text-[15px] font-semibold text-white group-hover:text-[#FFD37D] transition-colors">
                              {item.title}
                            </div>
                            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mt-0.5">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {(pillar.note || pillar.concepts) && (
                    <div className="mt-6 pt-4 border-t border-white/[0.06]">
                      {pillar.note && (
                        <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                          {pillar.note}
                        </p>
                      )}
                      {pillar.concepts && (
                        <div className="flex flex-wrap gap-2">
                          {pillar.concepts.map((concept) => (
                            <span
                              key={concept}
                              className="px-2.5 py-1 text-[11px] sm:text-xs font-medium rounded-full bg-[#F5B04C]/[0.08] border border-[#F5B04C]/25 text-zinc-200"
                            >
                              {concept}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
