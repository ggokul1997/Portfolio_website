import { motion } from "framer-motion";
import { Code2, MapPin } from "lucide-react";

export default function AboutSection() {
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

  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-dark-secondary">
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
            data-testid="about-title"
          >
            ABOUT <span className="text-electric">ME</span>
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
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <p
              className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed"
              data-testid="about-description-1"
            >
              I'm G Gokul, a full-stack developer and AI engineer focused on
              agentic AI systems. I design and deploy enterprise-grade agents
              and RAG pipelines using LangChain/LangGraph and OpenAI APIs, and
              build intuitive UIs so non-technical users get real value.
            </p>
            <p
              className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed"
              data-testid="about-description-2"
            >
              My background spans MERN applications, Flask services, and
              production APIs; I care about reliable UX, clean architecture, and
              shipping fast without sacrificing quality.
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 bg-electric/10 text-electric rounded-full font-medium"
                data-testid="tag-ai-engineering"
              >
                AI Engineering
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 bg-neon/10 text-neon rounded-full font-medium"
                data-testid="tag-fullstack"
              >
                Full-Stack Development
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 bg-steel/10 text-steel rounded-full font-medium"
                data-testid="tag-enterprise"
              >
                Enterprise Solutions
              </motion.span>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="relative">
            <div className="aspect-square bg-gradient-to-br from-electric/20 to-neon/20 rounded-2xl p-1">
              <div className="w-full h-full bg-white dark:bg-dark-primary rounded-2xl flex items-center justify-center">
                <div className="text-center space-y-4" data-testid="about-card">
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Code2 className="w-16 h-16 text-electric mx-auto" />
                  </motion.div>
                  <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
                    Based in
                  </h3>
                  <div className="flex items-center justify-center space-x-2">
                    <MapPin className="w-5 h-5 text-steel" />
                    <p className="text-lg text-steel">Alappuzha, Kerala</p>
                  </div>
                  <div className="flex justify-center space-x-4 pt-4">
                    <motion.span
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: 0,
                      }}
                      className="w-3 h-3 bg-electric rounded-full"
                    />
                    <motion.span
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: 0.3,
                      }}
                      className="w-3 h-3 bg-neon rounded-full"
                    />
                    <motion.span
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: 0.6,
                      }}
                      className="w-3 h-3 bg-steel rounded-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
