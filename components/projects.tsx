import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Github } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const projects = [
  {
    title: "Autonomous Line-Following Robot",
    description:
      "An Arduino-based autonomous robot capable of following predefined paths using infrared sensors. Features obstacle avoidance, speed control, and real-time sensor calibration for precise navigation.",
    image: "/projects/robot.jpg",
    technologies: ["Arduino", "C++", "IR Sensors", "Motor Control", "3D Printing"],
    liveUrl: "#",
    githubUrl: "https://github.com",
  },
  {
    title: "File Automation Script",
    description:
      "A Python automation tool that organizes files, performs batch renaming, and manages backup schedules. Includes data scraping capabilities and scheduled task execution for streamlined workflows.",
    image: "/projects/automation.jpg",
    technologies: ["Python", "OS Module", "Scheduling", "Web Scraping", "CLI"],
    liveUrl: "#",
    githubUrl: "https://github.com",
  },
  {
    title: "Smart Home IoT Controller",
    description:
      "An ESP32-based smart home system with temperature monitoring, lighting control, and remote access via mobile app. Features MQTT protocol for reliable device communication.",
    image: "/projects/iot.jpg",
    technologies: ["ESP32", "C", "MQTT", "Sensors", "Circuit Design"],
    liveUrl: "#",
    githubUrl: "https://github.com",
  },
]

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 px-6 py-16 lg:px-12">
      <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-2 lg:gap-12">
        <div className="hidden lg:block" />
        <div>
          <h3 className="mb-8 text-sm font-semibold uppercase tracking-widest text-muted-foreground lg:hidden">
            Projects
          </h3>
          <div className="space-y-12">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
          <div className="mt-12">
            <Link
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-primary"
            >
              View Full Project Archive
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({
  title,
  description,
  image,
  technologies,
  liveUrl,
  githubUrl,
}: {
  title: string
  description: string
  image: string
  technologies: string[]
  liveUrl: string
  githubUrl: string
}) {
  return (
    <div className="group relative overflow-hidden rounded border border-border/50 bg-card/30 transition-all hover:border-primary/30 hover:bg-card/50">
      {/* Tech corner accents */}
      <div className="absolute -right-px -top-px z-10 h-6 w-6 border-r border-t border-primary/40" />
      <div className="absolute -bottom-px -left-px z-10 h-6 w-6 border-b border-l border-primary/40" />
      
      <div className="flex flex-col gap-4 p-5 sm:flex-row">
        <div className="relative h-32 w-full shrink-0 overflow-hidden rounded border border-border/50 bg-muted sm:h-28 sm:w-44">
          <Image
            src={image || "/placeholder.svg"}
            alt={title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
          {/* Scan line effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/5 opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
        <div className="flex-1">
          <h4 className="mb-2 flex items-center gap-3 font-medium text-foreground">
            <Link
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-primary"
            >
              {title}
              <ArrowUpRight className="h-3 w-3" />
            </Link>
            <Link
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary"
              aria-label={`View ${title} on GitHub`}
            >
              <Github className="h-4 w-4" />
            </Link>
          </h4>
          <p className="mb-3 text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="rounded-sm border border-primary/20 bg-primary/5 font-mono text-xs text-primary hover:bg-primary/10"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
