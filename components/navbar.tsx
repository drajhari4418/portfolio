"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ModeToggle } from "./mode-toggle"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import ScrollIndicator from "./scroll-indicator"

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)

      // Determine active section based on scroll position
      const sections = navItems.map((item) => item.href.substring(1))

      for (const section of sections.reverse()) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-md border-b" : "bg-transparent"
      }`}
    >
      <ScrollIndicator />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[200px]">
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="#home" className="interactive flex items-center gap-1.5">
              <motion.svg
                width="200"
                height="200"
                viewBox="0 0 80 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="drop-shadow-lg"
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <style>{`
                  @keyframes glow { 0%,100%{opacity:0.4} 50%{opacity:1} }
                  @keyframes blink { 0%,90%,100%{opacity:1} 95%{opacity:0} }
                  @keyframes typing { 0%{width:0} 50%{width:100%} 100%{width:0} }
                  @keyframes float1 { 0%,100%{transform:translateY(0);opacity:0.4} 50%{transform:translateY(-4px);opacity:0.8} }
                  @keyframes float2 { 0%,100%{transform:translateY(0);opacity:0.3} 50%{transform:translateY(-6px);opacity:0.7} }
                  @keyframes float3 { 0%,100%{transform:translateY(0);opacity:0.5} 50%{transform:translateY(-3px);opacity:0.9} }
                  @keyframes wave { 0%,100%{transform:rotate(0deg)} 25%{transform:rotate(8deg)} 75%{transform:rotate(-5deg)} }
                  .screen-glow { animation: glow 2s ease-in-out infinite; }
                  .blink { animation: blink 3s ease-in-out infinite; }
                  .float-a { animation: float1 3s ease-in-out infinite; }
                  .float-b { animation: float2 3.5s ease-in-out infinite 0.5s; }
                  .float-c { animation: float3 2.8s ease-in-out infinite 1s; }
                  .wave-hand { animation: wave 2s ease-in-out infinite; transform-origin: 42px 38px; }
                `}</style>

                {/* Body / torso */}
                <rect x="30" y="42" width="20" height="14" rx="4" fill="hsl(var(--primary))" />

                {/* Arms */}
                <motion.g className="wave-hand">
                  <rect x="48" y="42" width="8" height="4" rx="2" fill="hsl(var(--primary) / 0.8)" />
                  <circle cx="57" cy="44" r="3" fill="hsl(var(--primary))" />
                </motion.g>
                <rect x="24" y="44" width="8" height="4" rx="2" fill="hsl(var(--primary) / 0.8)" />

                {/* Head */}
                <circle cx="40" cy="30" r="12" fill="hsl(var(--primary))" />

                {/* Hair spikes */}
                <path d="M32 22 L35 16 L38 23" fill="hsl(var(--primary) / 0.6)" />
                <path d="M37 20 L40 13 L43 21" fill="hsl(var(--primary) / 0.5)" />
                <path d="M42 21 L45 15 L47 22" fill="hsl(var(--primary) / 0.6)" />

                {/* Eyes */}
                <motion.g
                  animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
                  transition={{ duration: 3, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
                  style={{ transformOrigin: "40px 29px" }}
                >
                  <circle cx="36" cy="29" r="2.5" fill="hsl(var(--background))" />
                  <circle cx="44" cy="29" r="2.5" fill="hsl(var(--background))" />
                  <circle cx="36.8" cy="28.5" r="1" fill="hsl(var(--foreground))" />
                  <circle cx="44.8" cy="28.5" r="1" fill="hsl(var(--foreground))" />
                </motion.g>

                {/* Smile */}
                <path d="M37 34 Q40 37 43 34" stroke="hsl(var(--background))" strokeWidth="1.5" strokeLinecap="round" fill="none" />

                {/* Blush */}
                <circle cx="33" cy="33" r="2" fill="hsl(350 80% 70% / 0.3)" />
                <circle cx="47" cy="33" r="2" fill="hsl(350 80% 70% / 0.3)" />

                {/* Laptop base */}
                <rect x="18" y="56" width="44" height="5" rx="2.5" fill="hsl(var(--muted))" stroke="hsl(var(--border))" strokeWidth="0.5" />

                {/* Laptop screen frame */}
                <rect x="22" y="44" width="36" height="14" rx="2" fill="hsl(var(--muted))" stroke="hsl(var(--border))" strokeWidth="0.5" />

                {/* Laptop screen */}
                <rect x="24" y="46" width="32" height="10" rx="1" fill="hsl(var(--background))" />

                {/* Screen content - code lines */}
                <motion.rect
                  x="26" y="48" width="14" height="1.2" rx="0.6"
                  fill="hsl(var(--primary) / 0.5)"
                  animate={{ width: [0, 14, 14, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.rect
                  x="26" y="50.5" width="20" height="1.2" rx="0.6"
                  fill="hsl(var(--primary) / 0.35)"
                  animate={{ width: [0, 20, 20, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                />
                <motion.rect
                  x="26" y="53" width="10" height="1.2" rx="0.6"
                  fill="hsl(var(--primary) / 0.45)"
                  animate={{ width: [0, 10, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                />

                {/* Screen glow */}
                <rect className="screen-glow" x="24" y="46" width="32" height="10" rx="1" fill="hsl(var(--primary) / 0.05)" />

                {/* Cursor blink */}
                <motion.rect
                  className="blink"
                  x="36" y="53" width="1.5" height="1.5" rx="0.3"
                  fill="hsl(var(--primary))"
                  animate={{ opacity: [1, 1, 0, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                />

                {/* Thought bubbles */}
                <motion.circle
                  className="float-a"
                  cx="56" cy="22" r="2"
                  fill="hsl(var(--primary) / 0.3)"
                />
                <motion.circle
                  className="float-b"
                  cx="60" cy="16" r="3"
                  fill="hsl(var(--primary) / 0.25)"
                />
                <motion.circle
                  className="float-c"
                  cx="65" cy="10" r="4"
                  fill="hsl(var(--primary) / 0.2)"
                />

                {/* Gear icon inside largest bubble */}
                <motion.g
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  style={{ transformOrigin: "65px 10px" }}
                >
                  <circle cx="65" cy="10" r="2" fill="none" stroke="hsl(var(--primary) / 0.4)" strokeWidth="0.8" />
                  <circle cx="65" cy="10" r="0.8" fill="hsl(var(--primary) / 0.4)" />
                </motion.g>
              </motion.svg>
            </Link>
          </motion.div>

          {/* Desktop menu */}
          <motion.nav
            className="hidden md:flex space-x-8"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, staggerChildren: 0.1 }}
          >
            {navItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Link
                  href={item.href}
                  className={`text-sm font-medium transition-colors interactive relative ${
                    activeSection === item.href.substring(1) ? "text-primary" : "hover:text-primary"
                  }`}
                >
                  {item.name}
                  {activeSection === item.href.substring(1) && (
                    <motion.span
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
                      layoutId="activeSection"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </motion.div>
            ))}
          </motion.nav>

          <motion.div
            className="flex items-center"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ModeToggle />

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden ml-2 interactive"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <motion.div
          className="md:hidden bg-background/95 backdrop-blur-md border-b"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Link
                  href={item.href}
                  className={`block px-3 py-2 text-base font-medium transition-colors ${
                    activeSection === item.href.substring(1) ? "text-primary" : "hover:text-primary"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  )
}
