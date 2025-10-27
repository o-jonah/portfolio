import { Card, CardContent } from "@/components/ui/card"
import { Code2, Lightbulb, Rocket, Users } from "lucide-react"
import { ResumeDownload } from "@/components/resume-download"
import { Button } from "react-day-picker"

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, scalable, and efficient code",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description: "Creative solutions to complex challenges",
  },
  {
    icon: Rocket,
    title: "Fast Learner",
    description: "Quickly adapting to new technologies and frameworks",
  },
  {
    icon: Users,
    title: "Team Player",
    description: "Collaborative approach to building great products",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-4 mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            Passionate developer with a keen eye for design and a love for creating exceptional digital experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">My Journey</h3>
            <p className="text-muted-foreground leading-relaxed text-pretty">
              I'm a full-stack developer with over 5 years of experience building web applications. My journey started
              with a curiosity about how websites work, and it has evolved into a passion for creating seamless user
              experiences and robust backend systems.
            </p>
            <p className="text-muted-foreground leading-relaxed text-pretty">
              I specialize in modern web technologies and love staying up-to-date with the latest trends in development.
              When I'm not coding, you'll find me contributing to open-source projects or exploring new technologies.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">What I Do</h3>
            <p className="text-muted-foreground leading-relaxed text-pretty">
              I build full-stack applications using modern frameworks and tools. From responsive front-end interfaces to
              scalable backend APIs, I handle the entire development lifecycle.
            </p>
            <p className="text-muted-foreground leading-relaxed text-pretty">
              My approach combines technical expertise with creative problem-solving to deliver solutions that not only
              work flawlessly but also provide an exceptional user experience.
            </p>
            
               <Button size="lg" variant="outline" asChild>
                            <a href="https://jonah-odongo-resume.vercel.app/">View Resume</a>
              </Button>
            
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight) => (
            <Card key={highlight.title} className="border-border bg-card">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <highlight.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold">{highlight.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed text-pretty">{highlight.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
