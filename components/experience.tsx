import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    period: "Present",
    title: "Technical Assistance & Automation",
    company: "Freelance",
    companyUrl: "#",
    description:
      "Helping businesses streamline operations through custom automation solutions, technical documentation management, and IoT integrations. Leveraging Python and C expertise to solve real-world problems.",
    technologies: ["Python", "C", "IoT", "Automation", "Technical Support"],
  },
  {
    period: "Academic Projects",
    title: "Robotics & Embedded Systems",
    company: "University",
    companyUrl: "#",
    description:
      "Designed and built autonomous robots and embedded systems projects requiring precise troubleshooting, circuit design, and structural engineering. Developed firmware for microcontrollers.",
    technologies: ["Arduino", "ESP32", "C++", "Robotics", "Circuit Design"],
  },
  {
    period: "Academic Projects",
    title: "IoT Development",
    company: "University",
    companyUrl: "#",
    description:
      "Created connected device solutions using Raspberry Pi and ESP32 microcontrollers. Implemented sensor networks, data logging systems, and remote monitoring applications.",
    technologies: ["Raspberry Pi", "ESP32", "Python", "MQTT", "Sensors"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 px-6 py-16 lg:px-12">
      <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-2 lg:gap-12">
        <div className="hidden lg:block" />
        <div>
          <h3 className="mb-8 text-sm font-semibold uppercase tracking-widest text-muted-foreground lg:hidden">
            Experience
          </h3>
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <ExperienceCard key={index} {...exp} />
            ))}
          </div>
          <div className="mt-12">
            <Link
              href="/resume.pdf"
              className="group inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-primary"
            >
              View Full Resume
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function ExperienceCard({
  period,
  title,
  company,
  companyUrl,
  description,
  technologies,
}: {
  period: string
  title: string
  company: string
  companyUrl: string
  description: string
  technologies: string[]
}) {
  return (
    <div className="group relative rounded border border-border/50 bg-card/30 p-5 transition-all hover:border-primary/30 hover:bg-card/50">
      {/* Tech corner accent */}
      <div className="absolute -right-px -top-px h-4 w-4 border-r border-t border-primary/40" />
      <div className="absolute -bottom-px -left-px h-4 w-4 border-b border-l border-primary/40" />
      
      <div className="mb-2 flex items-center gap-2 text-xs font-mono uppercase tracking-wide text-primary/80">
        <span className="h-px w-3 bg-primary/60" />
        {period}
      </div>
      <h4 className="mb-1 font-medium text-foreground">
        {title} ·{" "}
        <Link
          href={companyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-primary hover:underline"
        >
          {company}
          <ArrowUpRight className="h-3 w-3" />
        </Link>
      </h4>
      <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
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
  )
}
