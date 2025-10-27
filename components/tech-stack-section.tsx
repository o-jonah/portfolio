"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { GitHubStats } from "@/components/github-stats"

const techCategories = [
  {
    category: "Frontend",
    technologies: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 90 },
      { name: "TypeScript", level: 88 },
      { name: "Tailwind CSS", level: 92 },
    ],
  },
  {
    category: "Backend",
    technologies: [
      { name: "Node.js", level: 85 },
      { name: "Express", level: 82 },
      { name: "PostgreSQL", level: 55 },
      { name: "MongoDB", level: 61 },
    ],
  },
  {
    category: "Tools & Others",
    technologies: [
      { name: "Git", level: 90 },
      { name: "Docker", level: 45 },
      { name: "AWS", level: 30 },
      { name: "Vercel", level: 88 },
    ],
  },
]

export function TechStackSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section ref={sectionRef} id="tech-stack" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-4 mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">Tech Stack</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {techCategories.map((category) => (
            <Card key={category.category} className="border-border bg-card">
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold mb-6 text-center">{category.category}</h3>
                <div className="space-y-6">
                  {category.technologies.map((tech) => (
                    <div key={tech.name} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{tech.name}</span>
                        <span className="text-muted-foreground">{tech.level}%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
                          style={{ width: isVisible ? `${tech.level}%` : "0%" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-2xl mx-auto mb-8">
          <GitHubStats username="yourusername" />
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto text-pretty">
            Always learning and exploring new technologies. Currently diving deeper into serverless architectures, AI
            integration, and advanced performance optimization techniques.
          </p>
        </div>
      </div>
    </section>
  )
}
