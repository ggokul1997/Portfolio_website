import { motion } from "framer-motion";
import { Mail, Github } from "lucide-react";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-slate-50 dark:bg-dark-secondary py-12 border-t border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center items-center mb-6"
          >
            <h3 className="text-2xl font-display font-black text-slate-900 dark:text-white mr-4">
              G GOKUL
            </h3>
            <div className="flex space-x-4">
              <motion.a
                href="mailto:ggokull997@gmail.com"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-electric/10 hover:bg-electric text-electric hover:text-white rounded-lg flex items-center justify-center transition-colors duration-300"
                data-testid="footer-email-link"
              >
                <Mail className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://github.com/ggokull997"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-neon/10 hover:bg-neon text-neon hover:text-white rounded-lg flex items-center justify-center transition-colors duration-300"
                data-testid="footer-github-link"
              >
                <Github className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-600 dark:text-slate-400 mb-4"
            data-testid="footer-tagline"
          >
            Prompt Engineer • GenAI Developer • MERN Stack Developer
          </motion.p>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm text-steel"
            data-testid="footer-copyright"
          >
            © 2025 G Gokul. Built with React, Node.js, and passion for clean code.
          </motion.p>
        </div>
      </div>
    </motion.footer>
  );
}
