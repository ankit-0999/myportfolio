import { motion } from "motion/react";
import { Github, ExternalLink } from "lucide-react";
import Elern from "@/assets/projects/prd1.png";
import pms  from "@/assets/projects/pms.png";
import airbnb from "@/assets/projects/airbnb.png";
import foodDeliveryImage from "@/assets/projects/foodDeliveryImage.png";
import getMeAChaiImage from "@/assets/projects/fund.png";
import snakeAIImage from "@/assets/projects/snake.png";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const MacOsButtons = () => (
  <div className="flex gap-2 mb-4">
    <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors shadow-md" />
    <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors shadow-md" />
    <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors shadow-md" />
  </div>
);

const ProjectShowcase = () => {

  const projects = [
    {
      title: "E-Learning Platform",
      description:
        "A full-stack online education system with role-based access for Admins, Faculty, and Students. Built using Next.js 14, Express.js, and MongoDB, it includes features like course management, assignments, quizzes, grading, and performance tracking. Secure JWT-based authentication with refresh tokens ensures smooth user sessions.",
      tags: ["Next.js", "Express.js", "MongoDB", "Full-Stack", "JWT Auth"],
      links: {
        github: "https://github.com/ankit-0999/learning",
        demo: "https://your-deployment-link.com",
      },
      image: Elern,
      featured: true,
    },
    
    {
      title: "Property Management System ",
      description:
        "A modern, full-featured platform for managing properties with tools for reservations, room monitoring, and financial folio handling. Built with React, Redux, Node.js, and SQL, PMS simplifies operations for property managers through real-time updates and an intuitive UI powered by NextUI. Developed collaboratively by a team of 7 employee interns — I contributed as a backend developer, focusing on secure API development and data handling.",
      tags: ["React", "Node.js", "Redux", "SQL", "NextUI"],
      links: {
        github: "https://github.com/ankit-0999/Property-Management-System.git",
        demo: "http://localhost:5173", // Replace with deployed URL if available
      },
      image: pms, // Replace with your image variable
      featured: true,
    },
    
    {
      title: "Wanderlust",
      description:
        "Wanderlust is a full-featured travel listing web app built with Node.js, Express, MongoDB, and EJS. It allows users to create, review, and manage travel destinations. Features include user authentication with Passport.js, secure session management, CRUD operations for listings, and review systems with ratings. Built with scalable architecture and robust middleware support.",
      tags: ["Node.js", "Express", "MongoDB", "EJS", "Passport.js"],
      links: {
        github: "https://github.com/ankit-0999/AirbnbClone", // Replace with actual link
        demo: "http://localhost:8080", // Replace with deployed link if any
      },
      image: airbnb, // Replace with actual image variable
      featured: true,
    },
    {
      title: "Food Delivery App",
      description:
        "A full-stack food delivery platform with a user-friendly frontend, robust backend, and a dedicated admin panel. Users can browse food items, place orders via Cash or Stripe, and track their order history. Admins can manage food items and order statuses. Built with React, Node.js, Express, and MongoDB.",
      tags: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
      links: {
        github: "https://github.com/ankit-0999/zomato.git", // Replace with actual GitHub link
        demo: "https://your-food-app-demo-link.com", // Optional: Replace with actual deployed link
      },
      image: foodDeliveryImage, // Replace with a variable or URL of a project screenshot
      featured: true
    },

    {
      title: "Get Me A Chai",
      description:
        "A crowdfunding platform where fans can support creators by buying them a chai. Built with Next.js, MongoDB, and Razorpay, it features GitHub authentication, custom donation pages, dashboards, and a top supporters leaderboard. It ensures secure payments and a personalized creator experience.",
      tags: ["Next.js", "MongoDB", "Razorpay", "NextAuth", "Tailwind CSS"],
      links: {
        github: "https://github.com/ankit-0999/funding-web-app.git", // Replace with your actual GitHub repo
        demo: "https://getmechai.vercel.app", // Optional: Replace with live deployed link if available
      },
      image: getMeAChaiImage, // Use a screenshot of the app or hosted image URL
      featured: true
    },

    {
      title: "Snake AI with PyTorch",
      description:
        "A self-learning Snake game where an AI agent is trained using Deep Q-Learning. Built with PyTorch and Pygame, the AI learns to improve over time through rewards, while training progress is visualized in real-time. Includes manual play mode, model saving, and training plot visualization.",
      tags: ["Python", "PyTorch", "Reinforcement Learning", "Pygame", "AI"],
      links: {
        github: "https://github.com/ankit-0999/Snake-Game-AI-Bot-.git", // Replace with your actual repo
        demo: "", // Leave empty or add video/demo link if available
      },
      image: snakeAIImage, // Replace with a screenshot or hosted image URL of the game or training plot
      featured: false
    }
    
    
    
    
  ];

  return (
    <section
      id="projects"
      className="relative py-20 lg:py-24 bg-[#0b0b0f] text-slate-100 scroll-mt-16 overflow-hidden"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5B04C]/25 to-transparent" />

      <div className="w-full max-w-[1460px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#141419] border border-[#F5B04C]/30 text-[11px] font-semibold tracking-widest uppercase text-[#F5B04C] mb-4">
            <span>Selected Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Featured{" "}
            <span className="italic bg-gradient-to-r from-[#FFD37D] via-[#F5B04C] to-[#DF8E22] bg-clip-text text-transparent pr-1">
              Projects
            </span>
          </h2>
        </motion.div>

        <div className="space-y-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="flex flex-col lg:flex-row items-stretch group rounded-2xl p-[1px] bg-gradient-to-r from-[#F5B04C]/35 via-white/10 to-[#F5B04C]/20 hover:from-[#F5B04C]/65 hover:to-[#F5B04C]/40 transition-all duration-500 shadow-[0_16px_45px_rgba(0,0,0,0.45)]"
            >
              <div className="flex flex-col lg:flex-row w-full rounded-[15px] bg-[#111116] overflow-hidden">
                {/* Image Section */}
                <div className="lg:w-1/2 overflow-hidden bg-[#08080a]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full min-h-[240px] max-h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Text Section */}
                <Card className="lg:w-1/2 border-0 rounded-none bg-transparent shadow-none p-6 lg:p-8 flex flex-col justify-between">
                  <div>
                    <MacOsButtons />

                    <CardHeader className="p-0">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <div className="text-[#F5B04C] text-xs font-mono mb-2 tracking-wider uppercase">
                            {project.featured ? "Featured Project" : "AI / ML Project"}
                          </div>
                          <CardTitle className="text-2xl sm:text-3xl font-bold text-white">
                            {project.title}
                          </CardTitle>
                        </div>
                        <div className="flex gap-3">
                          <a
                            href={project.links.github}
                            aria-label={`${project.title} GitHub`}
                            className="p-2 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300 hover:text-[#F5B04C] hover:border-[#F5B04C]/50 transition-all duration-300"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Github size={19} />
                          </a>
                          {project.links.demo && (
                            <a
                              href={project.links.demo}
                              aria-label={`${project.title} Live Demo`}
                              className="p-2 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300 hover:text-[#F5B04C] hover:border-[#F5B04C]/50 transition-all duration-300"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink size={19} />
                            </a>
                          )}
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="p-0 mt-4">
                      <p className="mb-6 text-sm sm:text-base leading-relaxed text-zinc-300">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="px-3 py-1 text-xs font-medium rounded-full bg-[#F5B04C]/10 border border-[#F5B04C]/30 text-[#FFD37D]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectShowcase;
