import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border/30 px-6 py-12 lg:px-12">
      <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-2 lg:gap-12">
        <div className="hidden lg:block" />
        <div>
          {/* Status indicator */}
          <div className="mb-6 flex items-center gap-2 font-mono text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/75 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="text-primary">SYSTEM.STATUS: ONLINE</span>
          </div>
          
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Engineered with precision using{" "}
            <Link
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground hover:text-primary"
            >
              Next.js
            </Link>{" "}
            and{" "}
            <Link
              href="https://tailwindcss.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground hover:text-primary"
            >
              Tailwind CSS
            </Link>
            . Deployed on{" "}
            <Link
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground hover:text-primary"
            >
              Vercel
            </Link>
            .
          </p>
          
          <p className="mt-4 font-mono text-xs text-muted-foreground/60">
            {"// "}&copy; {new Date().getFullYear()} Kenth Vincent J. Bandico
          </p>
        </div>
      </div>
    </footer>
  )
}
