"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="about" ref={sectionRef} className="section relative">
      <div className="container mx-auto max-w-4xl px-4 h-full flex flex-col justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-8 text-center md:text-left"
        >
          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-white mb-6">
            About Me
          </motion.h2>

          <motion.div variants={itemVariants} className="space-y-4 text-lg text-muted-foreground leading-relaxed">
            <p>
              I am an AI Researcher and Full Stack Developer with a passion for building intelligent systems.
              My work bridges the gap between theoretical AI research and practical, deployed applications.
            </p>
            <p>
              I specialize in Multi-Agent Systems, Natural Language Processing, and Full Stack Web Development,
              focusing on creating scalable solutions that solve real-world problems.
            </p>
            <p className="pt-4 border-l-2 border-primary pl-4 italic bg-muted/20 rounded-r-lg p-2">
              🚀 Currently building: <span className="text-white font-medium">Cognitive Loom</span> — A human-AI symbiont for metacognition.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
