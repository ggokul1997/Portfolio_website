import { motion } from "framer-motion";
import { ExternalLink, Github, Microscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ProjectsSection() {
  const projects = [
    {
      title: "BranchGPT",
      year: "2025",
      description: "ChatGPT-like app with branching agent memory featuring branching sidebar threads on selected text for contextual queries.",
      features: [
        "Parallel/agentic reasoning via LangChain + OpenAI Assistants",
        "Custom UI for fast exploration of alternatives and context",
        "Advanced memory management system",
      ],
      technologies: ["LangChain", "OpenAI", "React", "TypeScript"],
      color: "electric",
      mockup: "chat",
    },
    {
      title: "Semantic Subtitle Translator",
      year: "2024",
      description: "Chrome extension for real-time subtitle translation & injection for YouTube using advanced AI translation models.",
      features: [
        "LangChain + OpenAI powered, runs seamlessly in-browser",
        "Focus on latency, UX, and unobtrusive controls",
        "Supports multiple languages with context awareness",
      ],
      technologies: ["Chrome Extension", "LangChain", "OpenAI", "JavaScript"],
      color: "neon",
      mockup: "youtube",
    },
    {
      title: "E-commerce Platform",
      year: "2024",
      description: "Full MERN stack e-commerce solution with complete product catalog, cart functionality, authentication, and admin dashboard.",
      features: [
        "Product catalog, cart, auth/login, admin dashboard",
        "Scalable REST backend and clean React UI",
        "Payment integration and order management",
      ],
      technologies: ["MongoDB", "Express", "React", "Node.js"],
      color: "steel",
      mockup: "ecommerce",
    },
  ];

  const caseStudies = [
    {
      title: "BranchGPT Case Study",
      description: "Explore the technical architecture, AI implementation challenges, and user experience design decisions that made BranchGPT unique in the conversational AI space.",
      topics: [
        "LangChain integration and memory management",
        "Branching conversation UI/UX design", 
        "Performance optimization strategies",
      ],
      color: "electric",
    },
    {
      title: "Subtitle Translator Case Study",
      description: "Learn about the challenges of building a real-time Chrome extension, optimizing for low-latency translation, and creating seamless YouTube integration.",
      topics: [
        "Chrome extension architecture and permissions",
        "Real-time translation optimization",
        "YouTube DOM manipulation strategies",
      ],
      color: "neon",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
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

  const renderMockup = (type: string, color: string) => {
    switch (type) {
      case "chat":
        return (
          <div className="absolute inset-4 bg-white dark:bg-dark-primary rounded-xl shadow-lg overflow-hidden">
            <div className="h-full flex">
              <div className="flex-1 p-4">
                <div className="space-y-3">
                  <div className="bg-slate-100 dark:bg-slate-800 rounded-lg p-3 text-sm">
                    <div className="font-medium mb-1">Main Thread</div>
                    <div className="text-slate-600 dark:text-slate-400">How does machine learning work?</div>
                  </div>
                  <div className={`bg-${color}/10 rounded-lg p-3 text-sm`}>
                    <div className="font-medium mb-1">Branch A</div>
                    <div className="text-slate-600 dark:text-slate-400">Deep dive into neural networks</div>
                  </div>
                  <div className="bg-neon/10 rounded-lg p-3 text-sm">
                    <div className="font-medium mb-1">Branch B</div>
                    <div className="text-slate-600 dark:text-slate-400">Practical applications</div>
                  </div>
                </div>
              </div>
              <div className="w-16 bg-slate-50 dark:bg-slate-800 flex flex-col items-center justify-center">
                <div className={`w-2 h-8 bg-${color} rounded-full mb-2`}></div>
                <div className="w-2 h-8 bg-neon rounded-full mb-2"></div>
                <div className="w-2 h-8 bg-steel rounded-full"></div>
              </div>
            </div>
          </div>
        );
      case "youtube":
        return (
          <div className="absolute inset-4 bg-white dark:bg-dark-primary rounded-xl shadow-lg overflow-hidden">
            <div className="h-full flex flex-col">
              <div className="flex-1 bg-slate-900 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-red-500 text-4xl">▶</div>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-black/80 text-white text-xs px-2 py-1 rounded">
                    Original: "Hello, welcome to our channel"
                  </div>
                  <div className={`bg-${color}/80 text-white text-xs px-2 py-1 rounded mt-1`}>
                    Translated: "നമസ്കാരം, ഞങ്ങളുടെ ചാനലിലേക്ക് സ്വാഗതം"
                  </div>
                </div>
              </div>
              <div className="h-12 bg-slate-100 dark:bg-slate-800 flex items-center px-4">
                <div className={`w-3 h-3 bg-${color} rounded-full mr-2`}></div>
                <span className="text-xs text-slate-600 dark:text-slate-400">Real-time Translation Active</span>
              </div>
            </div>
          </div>
        );
      case "ecommerce":
        return (
          <div className="absolute inset-4 bg-white dark:bg-dark-primary rounded-xl shadow-lg overflow-hidden">
            <div className="h-full flex flex-col">
              <div className="h-8 bg-slate-100 dark:bg-slate-800 flex items-center px-4 border-b border-slate-200 dark:border-slate-700">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="ml-4 text-xs text-slate-600 dark:text-slate-400">TechStore - E-commerce Platform</div>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-2 p-4">
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="bg-slate-100 dark:bg-slate-800 rounded-lg p-3">
                    <div className="w-full h-16 bg-slate-300 dark:bg-slate-700 rounded mb-2"></div>
                    <div className="text-xs font-medium">Product {item}</div>
                    <div className="text-xs text-steel">${99 * item}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-dark-secondary">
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
            data-testid="projects-title"
          >
            FEATURED <span className="text-electric">PROJECTS</span>
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-electric to-neon mx-auto"
          />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-12"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className={`group relative overflow-hidden rounded-3xl bg-white dark:bg-dark-primary border-2 border-transparent hover:border-${project.color} transition-all duration-500 hover:shadow-2xl hover:shadow-${project.color}/20`}
              data-testid={`project-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="md:grid md:grid-cols-2 gap-0">
                <div className={`p-12 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                  <div className="flex items-center mb-6">
                    <div className={`w-3 h-3 bg-${project.color} rounded-full mr-4`}></div>
                    <div>
                      <h3 className="text-3xl font-display font-black text-slate-900 dark:text-white">
                        {project.title}
                      </h3>
                      <span className="text-steel font-medium">{project.year}</span>
                    </div>
                  </div>
                  <p className="text-lg text-slate-700 dark:text-slate-300 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {project.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start text-slate-700 dark:text-slate-300"
                      >
                        <div className={`w-2 h-2 bg-${project.color} rounded-full mt-2 mr-3 flex-shrink-0`}></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-3 mb-6">
                    {project.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className={`bg-${project.color}/10 text-${project.color} hover:bg-${project.color}/20`}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex space-x-4">
                    <Button
                      className={`bg-${project.color} text-white hover:bg-${project.color}/90`}
                      data-testid={`button-demo-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                    <Button
                      variant="outline"
                      className={`border-${project.color} text-${project.color} hover:bg-${project.color} hover:text-white`}
                      data-testid={`button-code-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <Github className="w-4 h-4 mr-2" />
                      View Code
                    </Button>
                  </div>
                </div>
                <div className={`relative h-64 md:h-full bg-gradient-to-br from-${project.color}/10 to-slate-200/20 ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                  {renderMockup(project.mockup, project.color)}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Case Studies Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-20 pt-16 border-t border-slate-200 dark:border-slate-800"
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h3 className="text-3xl font-display font-black text-slate-900 dark:text-white mb-4">
              DETAILED <span className="text-neon">CASE STUDIES</span>
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Deep dives into the development process and technical challenges
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {caseStudies.map((study) => (
              <motion.div
                key={study.title}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                className={`group p-8 bg-white dark:bg-dark-primary rounded-2xl border-2 border-transparent hover:border-${study.color} transition-all duration-300 hover:shadow-xl hover:shadow-${study.color}/10`}
                data-testid={`case-study-${study.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="flex items-center mb-6">
                  <Microscope className={`w-6 h-6 text-${study.color} mr-4`} />
                  <h4 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
                    {study.title}
                  </h4>
                </div>
                <p className="text-slate-700 dark:text-slate-300 mb-6">
                  {study.description}
                </p>
                <ul className="space-y-2 mb-6 text-sm">
                  {study.topics.map((topic, topicIndex) => (
                    <li
                      key={topicIndex}
                      className="flex items-center text-slate-600 dark:text-slate-400"
                    >
                      <div className={`w-2 h-2 bg-${study.color} rounded-full mr-3`}></div>
                      {topic}
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full bg-${study.color}/10 text-${study.color} hover:bg-${study.color} hover:text-white`}
                  data-testid={`button-case-study-${study.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  Read Full Case Study
                </Button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
