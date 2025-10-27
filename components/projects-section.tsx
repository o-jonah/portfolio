"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const projects = [
  {
    title: "Evently App",
    description:
      "A project to showcase a power of clerk for handling authentication in fullstack applications.",
    image: "/modern-ecommerce-website.png",
    tags: ["Next.js", "TypeScript", "Clerk", "Mongo DB"],
    category: "Full Stack",
    demo: "https://evently-ej8t.vercel.app/",
  },
  {
    title: "Admin Travel Dashboard",
    description: "A production ready template for building full-stack React applications using React Router",
    image: "/task-management-dashboard.png",
    tags: ["Next.js", "Node.js", "Stripe", "Syncfusion", "Appwrite"],
    category: "Full Stack",
    demo: "https://demo.com",
  },
  {
    title: "Vision Group Analytics Dashboard",
    description:
      "A unified, AI-driven analytics platform designed to centralize data access, empower all Vision Group departments with actionable insights, and support informed decision-making across all hierarchy levels.",
    image: "/ai-content-generator-interface.png",
    tags: ["React", "OpenAI", "Node.js", "Tailwind", "Supabase", "API"],
    category: "AI/ML",
    demo: "https://vgad-aphb.onrender.com/",
  },
  {
    title: "Umacare Admin Dashboard",
    description: "Admin dashboard to monitor progress of organisation, the clients, the cregivers and payments and other admin rights.",
    image: "/weather-dashboard-interface.png",
    tags: ["React", "TypeScript", "API", "Charts", "Postgres"],
    category: "Frontend",
    demo: "https://admin-3poc.onrender.com/",
  },
  /*
  {
    title: "Umacare Caregiver App",
    description: "Caregiver application of people interested in wirking as caregivers register to application and organisation authorises them.",
    image: "/portfolio-builder-interface.jpg",
    tags: [ "React Native", "Tailwind", "Vercel", "Postgres"],
    category: "Mobile",
    github: "https://github.com",
    demo: "https://demo.com",
  },
  {
    title: "Umacare Client App",
    description: "A clent App for making booking of a caregiver and make payments and monitor the patients well being.",
    image: "/fitness-tracker-mobile-app.jpg",
    tags: ["React Native", "Firebase", "Charts", "Superbase"],
    category: "Mobile",
    github: "https://github.com",
    demo: "https://demo.com",
  },*/
]

const categories = ["All", "Full Stack", "Frontend", "AI/ML", "Mobile"]

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredProjects =
    selectedCategory === "All" ? projects : projects.filter((project) => project.category === selectedCategory)

  return (
    <section id="projects" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-4 mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            A selection of my recent work showcasing various technologies and problem-solving approaches
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="transition-all"
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <Card
              key={project.title}
              className="overflow-hidden border-border bg-card group animate-in fade-in duration-500"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                />
                <Badge className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm">{project.category}</Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-xl text-balance">{project.title}</CardTitle>
                <CardDescription className="leading-relaxed text-pretty">{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button size="sm" asChild>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live Demo
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No projects found in this category.</p>
          </div>
        )}
      </div>
    </section>
  )
}
