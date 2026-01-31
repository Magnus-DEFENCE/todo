"use client"

import Link from "next/link"
import { Terminal } from "lucide-react"

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
]

export function Header() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-border/30 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-12">
        <Link 
          href="/" 
          className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
        >
          <Terminal className="h-4 w-4 text-primary" />
          <span className="text-primary">{">"}</span>KVJB
        </Link>
        <ul className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
              >
                <span className="text-primary/50">{"/"}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
