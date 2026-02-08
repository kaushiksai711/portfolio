"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface SkillCategory {
  name: string
  icon: string
  capabilities: string[]
}

export function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  const skillCategories: SkillCategory[] = [
    {
      name: "Languages",
      icon: "💻",
      capabilities: ["Python", "Java", "JavaScript", "TypeScript"],
    },
    {
      name: "AI/ML",
      icon: "🤖",
      capabilities: [
        "TensorFlow, Keras, SciKit-Learn",
        "Transformers, LangChain, LangGraph",
        "Multi-Agentic Systems, Google ADK",
        "Deep Learning & NLP"
      ],
    },
    {
      name: "Data Science",
      icon: "📊",
      capabilities: ["PySpark", "Tableau", "Databricks", "Data Visualization"],
    },
    {
      name: "Web Development",
      icon: "🌐",
      capabilities: [
        "React, Node.js, Express, Next.js",
        "Firebase, MongoDB",
        "PostgreSQL, MySQL",
        "RESTful APIs"
      ],
    },
    {
      name: "Tools",
      icon: "🛠️",
      capabilities: ["Docker, Kubernetes", "Google Cloud, Linux", "GitHub, GitLab", "CI/CD Pipelines"],
    },
    {
      name: "Concepts",
      icon: "🧩",
      capabilities: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming (OOP)",
        "Operating Systems (OS)",
        "System Design"
      ],
    },
  ]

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
    <section id="skills" ref={sectionRef} className="section relative">
      <div className="container mx-auto max-w-6xl px-4 h-full flex flex-col justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-12"
        >
          <motion.div variants={itemVariants} className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Skills</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A comprehensive overview of my technical expertise and proficiencies
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category) => (
              <motion.div
                key={category.name}
                variants={itemVariants}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <Card className="bg-card border-muted hover:border-primary/50 transition-colors h-full">
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center text-white">
                      <span className="mr-2 text-2xl">{category.icon}</span>
                      {category.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 list-disc pl-5">
                      {category.capabilities.map((capability) => (
                        <li key={capability} className="text-white text-sm">
                          {capability}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
