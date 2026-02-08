"use client"

import { useEffect, useRef } from "react"
import { motion, useAnimation } from "framer-motion"

export function HeroSection() {
  const controls = useAnimation()
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    controls.start({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    })
  }, [controls])

  return (
    <section id="hero" className="section relative">
      <div className="container mx-auto max-w-6xl px-4 h-full flex flex-col justify-center items-center">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={controls} className="text-center">
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-4 text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Hi, I'm Kaushik.
          </motion.h1>

          <motion.h2
            className="text-xl md:text-2xl text-primary mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            AI Researcher & Full Stack Developer
          </motion.h2>

          <motion.div
            className="flex flex-wrap justify-center gap-4 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
          >
            {["Scalable AI", "Digital Public Goods", "Full Stack"].map((skill, index) => (
              <motion.div
                key={skill}
                className="px-4 py-2 bg-muted rounded-full text-white text-sm font-medium border border-primary/20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 + index * 0.1, duration: 0.5 }}
              >
                {skill}
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
          >
            <motion.button
              className="px-6 py-3 bg-primary text-white rounded-full font-medium mr-4 hover:bg-primary/80 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects
            </motion.button>
            <motion.button
              className="px-6 py-3 bg-transparent border border-primary text-primary rounded-full font-medium hover:bg-primary/10 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
