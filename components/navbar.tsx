"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Home" },
  { href: "/garden", label: "3D Garden" },
  { href: "/quiz", label: "Herbal Quiz" },
  { href: "/guide", label: "Ayurvedic Guide" },
  { href: "/chat", label: "Chatbot" },
  { href: "/about", label: "About" },
  { href: "/login", label: "Login" },
]

export function Navbar() {
  const pathname = usePathname()
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-secondary/70 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary/90">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 text-primary-foreground">
              {/* Simple leaf logo */}
              <path
                fill="currentColor"
                d="M20 3c-6.2 1-10.2 4-12 9A6.5 6.5 0 0 0 4 18.5c0 .28.22.5.5.5s.5-.22.5-.5A5.5 5.5 0 0 1 10.5 13c5-1.8 8-5.8 9-12a.5.5 0 0 0-.5-.57c-.17 0-.33.03-.5.07zM11 14.5c-3.037 0-5.5 2.463-5.5 5.5 0 .28.22.5.5.5s.5-.22.5-.5a4.5 4.5 0 0 1 4.5-4.5c.28 0 .5-.22.5-.5s-.22-.5-.5-.5z"
              />
            </svg>
          </span>
          <span className="text-sm font-semibold tracking-wide">Vrikshaveda</span>
        </Link>
        <ul className="flex items-center gap-1 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={cn(
                  "rounded-md px-3 py-2 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2",
                  pathname === l.href && "bg-muted",
                  l.href === "/login" && "font-medium text-primary hover:bg-primary/10",
                )}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
