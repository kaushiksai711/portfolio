"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Twitter, Mail, MapPin, Phone } from "lucide-react"

export function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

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
    <section id="contact" ref={sectionRef} className="section relative">
      <div className="container mx-auto max-w-6xl px-4 h-full flex flex-col justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-12"
        >
          <motion.div variants={itemVariants} className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get In Touch</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Have a project in mind or want to collaborate? Feel free to reach out!
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="bg-card border-muted hover:border-primary/50 transition-colors">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Mail className="w-6 h-6 text-primary" />
                  Email Me
                </CardTitle>
                <CardDescription>
                  The best way to reach me. I respond within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-xl text-white font-medium">kaushiksaimamidi@gmail.com</p>
                <Button className="w-full bg-primary hover:bg-primary/80 text-white" asChild>
                  <a href="mailto:kaushiksaimamidi@gmail.com">Send Email</a>
                </Button>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="bg-card border-muted hover:border-primary/50 transition-colors">
                <CardHeader>
                  <CardTitle className="text-white">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 text-primary mr-3 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-white">Location</p>
                      <p className="text-sm text-muted-foreground">Hyderabad, India</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Phone className="w-5 h-5 text-primary mr-3 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-white">Phone</p>
                      <p className="text-sm text-muted-foreground">+91 9381046084</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border-muted hover:border-primary/50 transition-colors">
                <CardHeader>
                  <CardTitle className="text-white">Social Media</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex space-x-4">
                    <a
                      href="https://github.com/kaushiksai711"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 transition-colors"
                    >
                      <Github className="w-5 h-5 text-white" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/kaushik-sai-mamidi-663b412a0/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 transition-colors"
                    >
                      <Linkedin className="w-5 h-5 text-white" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
