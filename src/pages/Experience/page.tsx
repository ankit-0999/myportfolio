import { Card } from "@/components/ui/card";
import { Briefcase, Calendar, Code } from "lucide-react";
import { ReactNode } from "react";
import { motion } from "framer-motion";

// Import images for experience cards
import hackathonImage from "../../assets/projects/1.png";
import hotelAppImage from "../../assets/projects/2.jpeg";
import ecommerceImage from "../../assets/projects/3.webp";
import javaImage from "../../assets/projects/java-programming-tutorial.jpg";

export default function ProfessionalJourney() {
  return (
    <section
      id="experience"
      className="relative py-20 lg:py-24 bg-[#08080a] text-white scroll-mt-16 overflow-hidden"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5B04C]/25 to-transparent" />

      {/* Subtle Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-12 right-[10%] w-[480px] h-[360px] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(245,176,76,0.08)_0%,_transparent_72%)] blur-3xl" />
      </div>

      <div className="relative w-full max-w-[1460px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#141419] border border-[#F5B04C]/30 text-[11px] font-semibold tracking-widest uppercase text-[#F5B04C] mb-4">
            <span>Career &amp; Milestones</span>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: -16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white"
          >
            Professional{" "}
            <span className="italic bg-gradient-to-r from-[#FFD37D] via-[#F5B04C] to-[#DF8E22] bg-clip-text text-transparent pr-1">
              Journey
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-base sm:text-lg max-w-2xl mx-auto text-zinc-400"
          >
            A timeline of my achievements and experiences.
          </motion.p>
        </div>

        <motion.div
          className="grid grid-cols-1 xl:grid-cols-2 mx-auto gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
        >
          <ExperienceCard
            title="Hackathon Achievements"
            company="Multiple Prestigious Institutes"
            period="2025"
            image={hackathonImage}
            description={
              <ul className="list-disc pl-4 space-y-2">
                <li>
                  🥇 <strong>1st Place</strong> at <strong>Febrithon</strong>, KIIT
                  University – Built an innovative solution under time constraints with
                  real-world impact.
                </li>
                <li>
                  🥇 <strong>1st Place</strong> at <strong>Trithon</strong>, Trident
                  Academy – Developed <em>Eviro</em>, an AI-powered tool to reduce
                  carbon emissions in code.
                </li>
                <li>
                  🥈 <strong>2nd Place</strong> at{" "}
                  <strong>IIT Bhubaneswar Hackathon</strong> – Tackled a web designing
                  problem and solved it within 24 hours with scalable AI solutions.
                </li>
                <li>
                  🏅 <strong>Runner-Up</strong> at{" "}
                  <strong>IIIT Bhubaneswar Hackathon</strong> – Tackled a web designing
                  problem and solved it within 12 hours, creating a smart automation
                  tool with a focus on performance optimization.
                </li>
                <li>
                  Winning the hackathon at KIIT University provided me with the
                  opportunity to launch my startup based on the project idea selected
                  there. The project, an AI-based software application, focuses on
                  reducing carbon emissions and has the potential to create a
                  significant environmental impact.
                </li>
              </ul>
            }
            icon={<Code />}
          />

          <ExperienceCard
            title="Full-Stack Developer"
            company="Hotel Web Application | Intern | Rofabas PMS"
            period="Sep 2024 - Feb 2025"
            image={hotelAppImage}
            description="Built a full-stack application with a dynamic frontend using React.js, styled with Tailwind CSS, and enhanced with React Router, React Toastify, and React features. Backend using Sails.js with MongoDB and MySQL for data management, along with secure authentication using bcrypt.js and JWT."
            icon={<Code />}
          />

          <ExperienceCard
            title="Mern-Stack Developer"
            company="TechnoBoot Pvt Ltd | Intern"
            period="June 2024 - July 2024"
            image={ecommerceImage}
            description="Designed and developed a full-stack e-commerce application featuring secure authentication and real-time payment processing. Created RESTful APIs for product management, user registration, login/logout, and order processing. Integrated Cloudinary for image uploads and Stripe for payment gateway functionality."
            icon={<Briefcase />}
          />

          <ExperienceCard
            title="Java Programming"
            company="CTTC | Intern"
            period="June 2023 - July 2023"
            image={javaImage}
            description="Acquired strong proficiency in core and advanced Java concepts, including object-oriented programming (OOP), multi-threading, exception handling, and file handling."
            icon={<Briefcase />}
          />
        </motion.div>
      </div>
    </section>
  );
}

interface ExperienceCardProps {
  title: string;
  company: string;
  period: string;
  description: ReactNode;
  icon: ReactNode;
  image?: string;
}

const ExperienceCard = ({
  title,
  company,
  period,
  description,
  icon,
  image,
}: ExperienceCardProps) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      }}
    >
      <Card className="group h-full bg-[#121217]/90 border-white/[0.07] hover:border-[#F5B04C]/40 rounded-2xl shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden">
        {image && (
          <div className="w-full h-44 overflow-hidden bg-[#08080a]">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
            />
          </div>
        )}
        <div className="flex flex-col p-6 gap-2">
          <div className="flex items-center gap-2.5 mb-1">
            <div className="size-5 text-[#F5B04C]">{icon}</div>
            <h3 className="text-lg font-bold text-white">{title}</h3>
          </div>

          <div>
            <p className="font-medium text-sm text-[#FFD37D]">{company}</p>
            <div className="flex items-center gap-1.5 text-zinc-400 mt-1 mb-3">
              <Calendar className="size-3.5" />
              <span className="text-xs">{period}</span>
            </div>
            <div className="text-zinc-300 text-sm leading-relaxed">{description}</div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
