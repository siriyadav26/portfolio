"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Linkedin, Github, ChevronDown, Download } from "lucide-react";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-teal-50/30 to-emerald-50/20 overflow-hidden"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-teal-100/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-100/40 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-50/30 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 border border-teal-200/50 text-teal-700 text-sm font-medium mb-6">
            <span className="size-2 bg-teal-500 rounded-full animate-pulse" />
            Open to Opportunities
          </div>
        </motion.div>

        <motion.h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
        >
          Hi, I&apos;m{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-500">
            Siri V
          </span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-gray-600 mb-2 font-medium"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        >
          Computer Science Engineer | Full-Stack Developer | Problem Solver
        </motion.p>

        <motion.p
          className="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto mb-8 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
        >
          A CS undergrad at JSSATE Bangalore with a 9.4 CGPA, passionate about
          backend systems, scalable architecture, and building full-stack
          applications with the MERN stack.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
        >
          <Button
            asChild
            size="lg"
            className="bg-teal-600 hover:bg-teal-700 text-white shadow-lg shadow-teal-200/50 px-8"
          >
            <a href="#projects">View Projects</a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-teal-200 text-teal-700 hover:bg-teal-50 hover:text-teal-800 px-8"
          >
            <a href="#" target="_blank" rel="noopener noreferrer">
              <Download className="size-4" />
              Download Resume
            </a>
          </Button>
        </motion.div>

        {/* Contact Icons */}
        <motion.div
          className="flex items-center justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
        >
          <a
            href="mailto:yadavsiri74@gmail.com"
            className="flex items-center justify-center size-10 rounded-full bg-white border border-gray-200 text-gray-500 hover:text-teal-600 hover:border-teal-200 hover:shadow-md transition-all"
            aria-label="Email"
          >
            <Mail className="size-4" />
          </a>
          <a
            href="tel:+919148056192"
            className="flex items-center justify-center size-10 rounded-full bg-white border border-gray-200 text-gray-500 hover:text-teal-600 hover:border-teal-200 hover:shadow-md transition-all"
            aria-label="Phone"
          >
            <Phone className="size-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/siri-v-416457313"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center size-10 rounded-full bg-white border border-gray-200 text-gray-500 hover:text-teal-600 hover:border-teal-200 hover:shadow-md transition-all"
            aria-label="LinkedIn"
          >
            <Linkedin className="size-4" />
          </a>
          <a
            href="https://github.com/siriyadav26"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center size-10 rounded-full bg-white border border-gray-200 text-gray-500 hover:text-teal-600 hover:border-teal-200 hover:shadow-md transition-all"
            aria-label="GitHub"
          >
            <Github className="size-4" />
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
      >
        <a
          href="#about"
          className="flex flex-col items-center text-gray-400 hover:text-teal-600 transition-colors"
          aria-label="Scroll down"
        >
          <span className="text-xs mb-1">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ChevronDown className="size-4" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
