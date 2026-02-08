"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Achievement {
  year: string
  title: string
  description: string
  icon: string
  link?: string
  linkText?: string
}

interface Certification {
  name: string
  organization: string
  date: string
  icon: string
}

export function AchievementsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 })

  const achievements: Achievement[] = [
    {
      year: "Feb 2026 - Present",
      title: "SEP Intern - JPMorganChase",
      description: "Software Engineer Program Internship",
      icon: "💼",
    },
    {
      year: "Jan 2026",
      title: "Survey Paper on Metacognitive Systems",
      description: "Published in IJRDET (Volume 15, Issue 1). A comprehensive survey on metacognitive architectures in AI.",
      icon: "📝",
      link: "https://www.ijrdet.com/files/Volume15Issue1/IJRDET_0126_173.pdf",
      linkText: "Read Paper"
    },
    {
      year: "Jun 2025 - Sep 2025",
      title: "Sunbird Open Source Contribution — Code4GovTech",
      description: "Leading development of a Model Context Protocol (MCP) AI assistant integrated with Sunbird Ed APIs. Built scalable, customized AI support using Claude Desktop for a platform serving 200M+ learners.",
      icon: "🤝",
    },
    {
      year: "May 2025 - Jul 2025",
      title: "Summer Intern - Turtil",
      description: "Built robust reward prediction for KarmaOS using an Offline AI microservice (FastAPI, SQLite, Docker). Achieved 0.974 AUC ROC by creating synthetic user datasets with SMOTE-R balancing.",
      icon: "🤖",
    },
    {
      year: "Feb 2025 - Apr 2025",
      title: "Generative AI + Prompt Engineering Intern - Edubot",
      description: "Built LLM applications using GPT, focusing on prompt engineering and fine-tuning. Explored ethical considerations and best practices in deploying GenAI systems for educational tools.",
      icon: "🧠",
    },
    {
      year: "2024",
      title: "LegalMind Research publication",
      description: "Published paper on LegalMind an Indian Legal Case Analysis Tool with Bentham Sciences",
      icon: "⚖️",
    },
    {
      year: "2024",
      title: "Hackathon Winner",
      description: "Won 2nd Place at HackIndia Hackathon for Queryverse project, selected for National Hackathon",
      icon: "🏆",
    },
    {
      year: "2025",
      title: "Research Funded",
      description: "Was Granted in-house funding for Real Time Crop Yield Prediction",
      icon: "🔬",
    },
    {
      year: "2024",
      title: "Hackathon Panel Winner",
      description: "Won panel winner award for CBIT-HacktoberFest 2024",
      icon: "🏆",
    },
    {
      year: "2022",
      title: "Scholarship Award",
      description: "Full scholarship for academic excellence in computer science",
      icon: "🎓",
    },
  ]

  const certifications: Certification[] = [
    {
      name: "Deep Learning-IITKGP",
      organization: "NPTEL",
      date: "2022",
      icon: "🧠",
    },
    {
      name: "Gen AI Certification",
      organization: "Google",
      date: "2023",
      icon: "📱",
    },
    {
      name: "Google Cloud Certification",
      organization: "Google",
      date: "2023",
      icon: "☁️",
    },
    {
      name: "Full Stack Web Development",
      organization: "Internshala",
      date: "2023",
      icon: "💻",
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
    <section id="achievements" ref={sectionRef} className="section relative">
      <div className="container mx-auto max-w-6xl px-4 h-full flex flex-col justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-12"
        >
          <motion.div variants={itemVariants} className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Experience & Timeline</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Highlighting key professional experiences, research, and milestones in my career
            </p>
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary to-secondary"></div>

              {/* Timeline Items */}
              <div className="space-y-12">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                  >
                    <div className="md:w-1/2 flex justify-center md:justify-end md:pr-8">
                      <motion.div
                        variants={itemVariants}
                        className={`w-full md:max-w-sm ${index % 2 === 0 ? "md:ml-8" : "md:mr-8"}`}
                      >
                        <Card className="bg-card border-muted hover:border-primary/50 transition-colors">
                          <CardHeader className="pb-2">
                            <Badge variant="outline" className="w-fit mb-2">
                              {achievement.year}
                            </Badge>
                            <CardTitle className="flex items-center text-white text-lg">
                              <span className="mr-2 text-xl">{achievement.icon}</span>
                              {achievement.title}
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-muted-foreground mb-3">{achievement.description}</p>
                            {achievement.link && (
                              <a
                                href={achievement.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-primary hover:underline flex items-center gap-1"
                              >
                                {achievement.linkText || "View Link"}
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                              </a>
                            )}
                          </CardContent>
                        </Card>
                      </motion.div>
                    </div>

                    <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                      <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-background"></div>
                    </div>

                    <div className="md:w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-16">
            <h3 className="text-xl font-bold text-white mb-6">Certifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {certifications.map((cert, index) => (
                <motion.div key={index} variants={itemVariants} whileHover={{ y: -5, transition: { duration: 0.2 } }}>
                  <Card className="bg-card border-muted hover:border-primary/50 transition-colors h-full">
                    <CardHeader className="pb-2">
                      <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-2xl mb-2">
                        {cert.icon}
                      </div>
                      <CardTitle className="text-white">{cert.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-primary font-medium">{cert.organization}</p>
                      <p className="text-sm text-muted-foreground">{cert.date}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
