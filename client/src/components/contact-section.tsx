import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, MapPin, Send, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const contactMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contactMutation.mutate(formData);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "ggokull997@gmail.com",
      href: "mailto:ggokull997@gmail.com",
      color: "electric",
    },
    {
      icon: Github,
      title: "GitHub",
      value: "github.com/ggokull997",
      href: "https://github.com/ggokull997",
      color: "neon",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Alappuzha, Kerala",
      href: null,
      color: "steel",
    },
  ];

  const availableFor = [
    "Full-stack development projects",
    "AI/LLM integration consulting",
    "Technical mentorship",
    "Freelance opportunities",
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

  return (
    <section id="contact" className="py-20 bg-white dark:bg-dark-primary">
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
            data-testid="contact-title"
          >
            GET IN <span className="text-electric">TOUCH</span>
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-electric to-neon mx-auto mb-6"
          />
          <motion.p
            variants={itemVariants}
            className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
            data-testid="contact-description"
          >
            Ready to build something amazing together? Let's discuss your next
            project and turn your ideas into reality.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid lg:grid-cols-2 gap-16 items-start"
        >
          {/* Contact Information */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-6">
                Let's Connect
              </h3>
              <div className="space-y-6">
                {contactInfo.map((info) => {
                  const IconComponent = info.icon;
                  return (
                    <motion.div
                      key={info.title}
                      whileHover={{ x: 5 }}
                      className="flex items-center group"
                      data-testid={`contact-info-${info.title.toLowerCase()}`}
                    >
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className={`w-12 h-12 bg-${info.color}/10 rounded-lg flex items-center justify-center mr-4 group-hover:bg-${info.color} transition-colors duration-300`}
                      >
                        <IconComponent className={`w-5 h-5 text-${info.color} group-hover:text-white`} />
                      </motion.div>
                      <div>
                        <div className="font-medium text-slate-900 dark:text-white">
                          {info.title}
                        </div>
                        {info.href ? (
                          <a
                            href={info.href}
                            target={info.href.startsWith("http") ? "_blank" : undefined}
                            rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className={`text-slate-600 dark:text-slate-400 hover:text-${info.color} transition-colors duration-300`}
                          >
                            {info.value}
                          </a>
                        ) : (
                          <div className="text-slate-600 dark:text-slate-400">
                            {info.value}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="pt-8 border-t border-slate-200 dark:border-slate-800">
              <h4 className="text-lg font-display font-bold text-slate-900 dark:text-white mb-4">
                Available for:
              </h4>
              <ul className="space-y-2">
                {availableFor.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    className="flex items-center text-slate-700 dark:text-slate-300"
                    data-testid={`available-for-${index}`}
                  >
                    <Check className="w-4 h-4 text-electric mr-3 flex-shrink-0" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={itemVariants}
            className="bg-slate-50 dark:bg-dark-secondary p-8 rounded-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
              <div>
                <Label htmlFor="name" className="text-slate-700 dark:text-slate-300">
                  Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Your full name"
                  className="mt-2 bg-white dark:bg-dark-primary border-slate-300 dark:border-slate-600 focus:ring-electric focus:border-electric"
                  data-testid="input-name"
                />
              </div>
              
              <div>
                <Label htmlFor="email" className="text-slate-700 dark:text-slate-300">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="your@email.com"
                  className="mt-2 bg-white dark:bg-dark-primary border-slate-300 dark:border-slate-600 focus:ring-electric focus:border-electric"
                  data-testid="input-email"
                />
              </div>
              
              <div>
                <Label htmlFor="subject" className="text-slate-700 dark:text-slate-300">
                  Subject
                </Label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  placeholder="What's this about?"
                  className="mt-2 bg-white dark:bg-dark-primary border-slate-300 dark:border-slate-600 focus:ring-electric focus:border-electric"
                  data-testid="input-subject"
                />
              </div>
              
              <div>
                <Label htmlFor="message" className="text-slate-700 dark:text-slate-300">
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project or what you'd like to discuss..."
                  className="mt-2 bg-white dark:bg-dark-primary border-slate-300 dark:border-slate-600 focus:ring-electric focus:border-electric resize-none"
                  data-testid="textarea-message"
                />
              </div>
              
              <Button
                type="submit"
                disabled={contactMutation.isPending}
                className="w-full px-8 py-4 bg-gradient-to-r from-electric to-neon text-white font-display font-bold text-lg rounded-lg hover:shadow-lg hover:shadow-electric/25 transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="button-send-message"
              >
                {contactMutation.isPending ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                  />
                ) : (
                  <Send className="w-5 h-5 mr-2" />
                )}
                {contactMutation.isPending ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
