"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Github, ExternalLink, Trophy, Star } from "lucide-react"

interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  category: string
  technologies: string[]
  image: string
  featured?: boolean
  links: {
    github?: string
    live?: string
  }
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 })
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  const projects: Project[] = [
    {
      id: "sunbird-mcp",
      title: "Sunbird MCP",
      description: "Scalable AI assistant for 200M+ learners (Code for GovTech)",
      longDescription: "A flagship open-source contribution to Sunbird Ed, a Digital Public Good serving 200M+ learners. Developed a Model Context Protocol (MCP) server that empowers AI assistants to search and retrieve educational content (textbooks, courses) directly from the Sunbird platform. This enables context-aware AI support at a national scale.",
      category: "Featured",
      technologies: ["Python", "Model Context Protocol", "Sunbird APIs", "Open Source", "AI Agents"],
      image: "/placeholder.svg?height=400&width=600",
      featured: true,
      links: {
        github: "https://github.com/Sunbird-Ed/Sunbird-MCP",
        live: ""
      }
    },
    {
      id: "kata-wealthmap",
      title: "Kata Wealthmap",
      description: "Deployed House Buying Platform with regional trend analysis",
      longDescription: "A comprehensive real estate platform enabling users to visualize property trends and regional data. Features an interactive map interface, detailed property information displays, and advanced filtering. Built as a deployed full-stack application with a separate frontend and backend, demonstrating production-ready architecture.",
      category: "Featured",
      technologies: ["TypeScript", "React", "Node.js", "Interactive Maps", "Data Visualization"],
      image: "/placeholder.svg?height=400&width=600",
      featured: true,
      links: {
        github: "https://github.com/KapiTal-wealth-map",
        live: "" // User mentioned deployed but didn't give link, keeping empty
      }
    },
    {
      id: "queryverse",
      title: "Queryverse",
      description: "National Hackathon Winner: AGI Chatbot with Adaptive Reasoning",
      longDescription: "Winner (2nd Runner Up) at HackIndia 2024. An AGI-powered chatbot using MeTTa for adaptive reasoning and a real-time Knowledge Graph. It ingests unstructured data to answer domain-specific queries with transparent explainability. Optimized for medical FAQs but adaptable to any domain in under 10 minutes.",
      category: "Featured",
      technologies: ["MeTTa", "Next.js", "Qdrant", "Redis", "Neo4j", "AGI"],
      image: "/placeholder.svg?height=400&width=600",
      featured: true,
      links: {
        github: "https://github.com/kaushiksai711/Queryverse",
        live: ""
      }
    },
    {
      id: "agroplanner",
      title: "AgroPlanner",
      description: "AI Farming Assistant using 26 years of NASA/ICRISAT data",
      longDescription: "A research-backed farming assistant providing seed-to-harvest guidance. Utilizes a Random Forest regressor trained on 26 years of historical data (53,000+ records) from NASA and ICRISAT to predict crop yields with >0.9 R² accuracy. Research paper accepted for publication.",
      category: "Research",
      technologies: ["Python", "Random Forest", "Data Science", "NASA/ICRISAT Data"],
      image: "/placeholder.svg?height=400&width=600",
      links: {
        github: "",
        live: ""
      }
    },
    {
      id: "legalmind",
      title: "LegalMind",
      description: "AI Legal Assistant for Indian Judicial System",
      longDescription: "Research project focusing on summarizing legal documents and identifying key personnel/laws violated. Designed to assist with the 4.3M+ pending cases in India. Research paper accepted by Bentham Sciences.",
      category: "Research",
      technologies: ["NLP", "Transformers", "Legal Tech", "Research"],
      image: "/placeholder.svg?height=400&width=600",
      links: {
        github: "",
        live: ""
      }
    },
    {
      id: "herbiverse",
      title: "Herbiverse",
      description: "VR Herbal Garden for Immersive Education",
      longDescription: "An interactive VR experience for exploring medicinal plants. Combines Unity WebGL with React to create an immersive educational platform. Features a forum for community knowledge sharing.",
      category: "Experiments",
      technologies: ["Unity", "React", "VR", "C#"],
      image: "/placeholder.svg?height=400&width=600",
      links: {
        github: "https://devpost.com/software/herbiverse",
        live: ""
      }
    },
    {
      id: "pdf-qa",
      title: "PDF Q&A System",
      description: "RAG System for Real-time Document Interaction",
      longDescription: "FastAPI backend using Google Gemini and Vector Search to allow users to chat with uploaded PDFs. Features WebSocket integration for real-time streaming responses.",
      category: "Experiments",
      technologies: ["FastAPI", "Gemini API", "Vector DB", "WebSockets"],
      image: "/placeholder.svg?height=400&width=600",
      links: {
        github: "https://drive.google.com/drive/folders/1LIGer98xQ5FGVEPlpdB1Rzus4zmRcwDn",
        live: ""
      }
    },
    {
      id: "langex",
      title: "Langex",
      description: "Language Exchange Platform",
      longDescription: "Hacktoberfest panel winner. A platform connecting language learners via video calls and gamified learning tools. Built with React and Firebase.",
      category: "Experiments",
      technologies: ["React", "Firebase", "WebRTC"],
      image: "/placeholder.svg?height=400&width=600",
      links: {
        github: "https://github.com/kaushiksai711/HTF24-Team-108",
        live: ""
      }
    }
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
    <section id="projects" ref={sectionRef} className="py-20 min-h-screen w-full bg-background">
      <div className="container mx-auto max-w-6xl px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-8"
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Selected Work</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A collection of high-impact projects, research, and experiments.
            </p>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Tabs defaultValue="featured" className="w-full">
              <div className="flex justify-center mb-8">
                <TabsList className="bg-muted">
                  <TabsTrigger value="featured" className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-amber-400" />
                    Featured
                  </TabsTrigger>
                  <TabsTrigger value="research">Research</TabsTrigger>
                  <TabsTrigger value="experiments">Experiments</TabsTrigger>
                  <TabsTrigger value="all">View All</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="featured" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {projects
                    .filter((project) => project.category === "Featured")
                    .map((project) => (
                      <ProjectCard key={project.id} project={project} onClick={() => setActiveProject(project)} />
                    ))}
                </div>
              </TabsContent>

              <TabsContent value="research" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {projects
                    .filter((project) => project.category === "Research")
                    .map((project) => (
                      <ProjectCard key={project.id} project={project} onClick={() => setActiveProject(project)} />
                    ))}
                </div>
              </TabsContent>

              <TabsContent value="experiments" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {projects
                    .filter((project) => project.category === "Experiments")
                    .map((project) => (
                      <ProjectCard key={project.id} project={project} onClick={() => setActiveProject(project)} />
                    ))}
                </div>
              </TabsContent>

              <TabsContent value="all" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} onClick={() => setActiveProject(project)} />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </motion.div>
      </div>

      {/* Project Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-card w-full max-w-3xl rounded-lg overflow-hidden shadow-xl border border-muted"
          >
            <div className="relative h-48 md:h-64 bg-muted">
              {/* No image placeholder for cleaner look, just a gradient or pattern would be better but sticking to simple */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20" />
              <div className="absolute bottom-4 left-6">
                <h3 className="text-3xl font-bold text-foreground">{activeProject.title}</h3>
                <p className="text-sm text-muted-foreground">{activeProject.category}</p>
              </div>
              <button
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-background/50 backdrop-blur-sm flex items-center justify-center hover:bg-background/80 transition-colors"
                onClick={() => setActiveProject(null)}
              >
                ✕
              </button>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-6">
                {activeProject.technologies.map((tech) => (
                  <Badge key={tech} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>

              <p className="text-muted-foreground mb-8 leading-relaxed">{activeProject.longDescription}</p>

              <div className="flex space-x-4">
                {activeProject.links.github && (
                  <Button variant="outline" className="flex items-center gap-2" asChild>
                    <a href={activeProject.links.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4" />
                      View Code
                    </a>
                  </Button>
                )}
                {activeProject.links.live && (
                  <Button className="flex items-center gap-2" asChild>
                    <a href={activeProject.links.live} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  )
}

interface ProjectCardProps {
  project: Project
  onClick: () => void
}

function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <motion.div whileHover={{ y: -5, transition: { duration: 0.2 } }} className="h-full">
      <Card
        className={`h-full bg-card border hover:border-primary/50 transition-all cursor-pointer overflow-hidden flex flex-col ${project.featured ? 'border-primary/20 shadow-lg shadow-primary/5' : 'border-muted'}`}
        onClick={onClick}
      >
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <CardTitle className="text-xl">{project.title}</CardTitle>
            {project.featured && <Trophy className="w-4 h-4 text-amber-400" />}
          </div>
          <CardDescription className="line-clamp-2">{project.description}</CardDescription>
        </CardHeader>
        <CardContent className="pb-4 flex-grow">
          <div className="flex flex-wrap gap-1 mt-2">
            {project.technologies.slice(0, 3).map((tech) => (
              <Badge key={tech} variant="outline" className="text-xs">
                {tech}
              </Badge>
            ))}
            {project.technologies.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{project.technologies.length - 3}
              </Badge>
            )}
          </div>
        </CardContent>
        <CardFooter className="pt-0 text-xs text-muted-foreground">
          Click for details
        </CardFooter>
      </Card>
    </motion.div>
  )
}
