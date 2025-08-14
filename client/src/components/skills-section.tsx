import { motion } from "framer-motion";
import { Bot, Server, Monitor, Settings, CheckCircle } from "lucide-react";

export default function SkillsSection() {
  const skillCategories = [
    {
      title: "AI/LLM",
      icon: Bot,
      color: "electric",
      skills: [
        "LangChain",
        "LangGraph", 
        "LlamaIndex",
        "Prompt Engineering",
        "RAG & Vector Embeddings",
      ],
    },
    {
      title: "Backend",
      icon: Server,
      color: "neon",
      skills: ["Node.js", "Express", "Flask (Python)", "REST APIs", "Data Modeling"],
    },
    {
      title: "Frontend",
      icon: Monitor,
      color: "steel",
      skills: [
        "React",
        "React Router",
        "Redux",
        "Chrome Extensions",
        "TypeScript",
      ],
    },
    {
      title: "Dev Practices",
      icon: Settings,
      color: "electric",
      skills: [
        "Git & GitHub",
        "MERN Stack",
        "Networking Basics",
        "Languages: English",
        "Malayalam, Hindi",
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section id="skills" className="py-20 bg-white dark:bg-dark-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-display font-black text-slate-900 dark:text-white mb-4"
            data-testid="skills-title"
          >
            TECHNICAL <span className="text-neon">SKILLS</span>
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-neon to-electric mx-auto"
          />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={cardVariants}
                whileHover={{ 
                  scale: 1.05, 
                  y: -5,
                  transition: { duration: 0.2 }
                }}
                className={`group p-8 bg-slate-50 dark:bg-dark-secondary rounded-2xl border-2 border-transparent hover:border-${category.color} transition-all duration-300 hover:shadow-xl hover:shadow-${category.color}/10`}
                data-testid={`skill-category-${category.title.toLowerCase().replace('/', '-')}`}
              >
                <div className="flex items-center mb-6">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <IconComponent className={`w-8 h-8 text-${category.color} mr-4`} />
                  </motion.div>
                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.li
                      key={skill}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ 
                        delay: skillIndex * 0.1,
                        duration: 0.3 
                      }}
                      className="flex items-center text-slate-700 dark:text-slate-300"
                      data-testid={`skill-${skill.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    >
                      <CheckCircle className={`w-4 h-4 text-${category.color} mr-3 flex-shrink-0`} />
                      <span className="text-sm">{skill}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
