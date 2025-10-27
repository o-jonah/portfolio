"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, GraduationCap } from "lucide-react"

const experiences = [
  {
    type: "education",
    title: "Apprentice",
    company: "Tech Innovations Inc.",
    location: "Remote",
    period: "2025 march - 2025 Sept",
    description:
      "Leading development of scalable web applications using Next.js, React, and Node.js. Mentoring junior developers and implementing best practices.",
    skills: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    type: "work",
    title: "Full Stack Developer",
    company: "Digital Solutions Ltd.",
    location: "New York, NY",
    period: "2020 - 2022",
    description:
      "Developed and maintained multiple client projects using modern web technologies. Collaborated with design teams to create responsive user interfaces.",
    skills: ["React", "JavaScript", "Express", "MongoDB", "AWS"],
  },
  {
    type: "education",
    title: "Bachelor of Science in Computer Science",
    company: "University of Technology",
    location: "Boston, MA",
    period: "2016 - 2020",
    description:
      "Graduated with honors. Focused on software engineering, algorithms, and web development. Active member of the coding club.",
    skills: ["Data Structures", "Algorithms", "Software Engineering", "Web Development"],
  },
  {
    type: "work",
    title: "Junior Web Developer",
    company: "StartUp Ventures",
    location: "Austin, TX",
    period: "2019 - 2020",
    description:
      "Internship and part-time role building responsive websites and web applications. Gained hands-on experience with modern frameworks.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Git"],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Experience & Education</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            My professional journey and educational background
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden sm:block" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                {/* Timeline dot */}
                <div className="absolute left-8 -translate-x-1/2 hidden sm:block">
                  <div className="w-4 h-4 rounded-full bg-primary border-4 border-background" />
                </div>

                <Card className="sm:ml-16 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        {exp.type === "work" ? (
                          <Briefcase className="h-6 w-6 text-primary" />
                        ) : (
                          <GraduationCap className="h-6 w-6 text-primary" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                          <div>
                            <h3 className="text-xl font-semibold text-balance">{exp.title}</h3>
                            <p className="text-primary font-medium">{exp.company}</p>
                          </div>
                          <Badge variant="secondary" className="self-start whitespace-nowrap">
                            {exp.period}
                          </Badge>
                        </div>

                        <p className="text-sm text-muted-foreground mb-2">{exp.location}</p>
                        <p className="text-muted-foreground mb-4 text-pretty">{exp.description}</p>

                        <div className="flex flex-wrap gap-2">
                          {exp.skills.map((skill) => (
                            <Badge key={skill} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
