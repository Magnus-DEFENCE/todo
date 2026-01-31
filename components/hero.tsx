import { Github, Linkedin, Twitter, Mail, Cpu, CircuitBoard, Wifi } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const socialLinks = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Mail, href: "mailto:hello@example.com", label: "Email" },
]

const techIcons = [
  { icon: Cpu, label: "Microcontrollers" },
  { icon: CircuitBoard, label: "Circuit Design" },
  { icon: Wifi, label: "IoT" },
]

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-center px-6 pt-20 lg:flex-row lg:items-start lg:gap-16 lg:px-12">
      <div className="mx-auto w-full max-w-6xl lg:grid lg:grid-cols-2 lg:gap-12">
        {/* Left Column - Fixed on larger screens */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          {/* Profile Picture with tech frame */}
          <div className="mb-6">
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary/40 via-primary/20 to-primary/40 blur-sm" />
              {/* Tech corner accents */}
              <div className="absolute -left-2 -top-2 h-6 w-6 border-l-2 border-t-2 border-primary/60" />
              <div className="absolute -right-2 -top-2 h-6 w-6 border-r-2 border-t-2 border-primary/60" />
              <div className="absolute -bottom-2 -left-2 h-6 w-6 border-b-2 border-l-2 border-primary/60" />
              <div className="absolute -bottom-2 -right-2 h-6 w-6 border-b-2 border-r-2 border-primary/60" />
              {/* Image container */}
              <div className="relative h-44 w-44 overflow-hidden rounded-full border-2 border-primary/30 bg-card sm:h-52 sm:w-52">
                <Image
                  src="/profile.jpg"
                  alt="Profile picture"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Tech icons */}
          <div className="mb-4 flex items-center gap-3">
            {techIcons.map((item) => (
              <div
                key={item.label}
                className="flex h-8 w-8 items-center justify-center rounded border border-primary/20 bg-primary/5 text-primary"
                title={item.label}
              >
                <item.icon className="h-4 w-4" />
              </div>
            ))}
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-5xl">
            <span className="text-balance">Kenth Vincent J. Bandico</span>
          </h1>
          <h2 className="mt-3 flex items-center gap-2 text-lg font-medium text-primary sm:text-xl">
            <span className="inline-block h-px w-4 bg-primary" />
            Embedded Systems Engineer
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Bridging the gap between hardware and software through robust firmware and robotics applications.
          </p>

          {/* Navigation Links */}
          <nav className="mt-12 hidden lg:block">
            <ul className="space-y-4">
              {["About", "Experience", "Projects"].map((item) => (
                <li key={item}>
                  <Link
                    href={`#${item.toLowerCase()}`}
                    className="group flex items-center gap-4 text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="h-px w-8 bg-muted-foreground transition-all group-hover:w-16 group-hover:bg-foreground" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Links */}
          <div className="mt-12 flex items-center gap-5">
            {socialLinks.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-foreground"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5" />
              </Link>
            ))}
          </div>
        </div>

        {/* Right Column - Scrollable content */}
        <div className="mt-16 lg:mt-0">
          <AboutSection />
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground lg:hidden">
        About
      </h3>
      <div className="space-y-4 text-muted-foreground">
        <p className="leading-relaxed">
          I am a{" "}
          <span className="font-medium text-foreground">Computer Engineering graduate</span>{" "}
          passionate about bridging the gap between hardware and software. I specialize in
          developing robust{" "}
          <span className="font-medium text-foreground">firmware</span> and{" "}
          <span className="font-medium text-foreground">robotics applications</span> that
          solve real-world problems through logical engineering.
        </p>
        <p className="leading-relaxed">
          Currently, I am exploring the field of{" "}
          <span className="font-medium text-foreground">Technical Assistance</span> and{" "}
          <span className="font-medium text-foreground">Automation</span>. I leverage my
          background in Python and C to help businesses streamline their operations, manage
          technical documentation, and develop custom{" "}
          <span className="font-medium text-foreground">IoT integrations</span>.
        </p>
        <p className="leading-relaxed">
          During my academic career, I&apos;ve had hands-on experience with{" "}
          <span className="font-medium text-foreground">Arduino</span>,{" "}
          <span className="font-medium text-foreground">Microcontrollers</span>, and{" "}
          <span className="font-medium text-foreground">Robotics</span>, building projects
          that require precise troubleshooting and structural design.
        </p>
      </div>

      {/* Skills Section */}
      <div className="mt-8">
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Skills
        </h4>
        <div className="space-y-3">
          <div>
            <span className="text-xs font-medium uppercase tracking-wide text-primary">Languages</span>
            <p className="mt-1 text-sm text-muted-foreground">Python, C, C++, JavaScript</p>
          </div>
          <div>
            <span className="text-xs font-medium uppercase tracking-wide text-primary">Hardware</span>
            <p className="mt-1 text-sm text-muted-foreground">Arduino, Raspberry Pi, ESP32, Circuit Design</p>
          </div>
          <div>
            <span className="text-xs font-medium uppercase tracking-wide text-primary">Specialties</span>
            <p className="mt-1 text-sm text-muted-foreground">Robotics, IoT, Scripting & Automation, Technical Support</p>
          </div>
        </div>
      </div>
    </section>
  )
}
