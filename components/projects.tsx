"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import Link from "next/link"
import { useRef } from "react"

const projects = [
  {
    title: "DigiSecERP Implementation",
    description:
      "Implemented DigiSecERP and collaborated with technical teams to streamline business operations. Focused on ERP implementation support, user onboarding and training, technical support, and business process optimization.",
    tags: ["DigiSecERP", "ERP Implementation", "User Training", "Business Process Optimization"],
    link: "#",
  },
  {
    title: "r-grocery-l",
    description:
      "Developed an online grocery platform with responsive design and user-friendly functionality. Built with modern web technologies featuring product management capabilities.",
    tags: ["JavaScript", "React.js", "Responsive UI", "Product Management"],
    link: "#",
  },
  {
    title: "tirthyatra",
    description:
      "Built a pilgrimage information platform providing destination and travel-related information. Features responsive design, information management, and user-friendly interface.",
    tags: ["JavaScript", "Responsive Design", "Information Management", "UI/UX"],
    link: "#",
  },
]

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  // References for each card to track mouse position
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  // Handle mouse move for 3D effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const card = cardRefs.current[index]
    if (!card) return

    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = (y - centerY) / 10
    const rotateY = (centerX - x) / 10

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
    card.style.transition = "transform 0.1s ease"
  }

  // Reset card position when mouse leaves
  const handleMouseLeave = (index: number) => {
    const card = cardRefs.current[index]
    if (!card) return

    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)"
    card.style.transition = "transform 0.5s ease"
  }

  return (
    <section id="projects" className="py-20">
      <div className="container px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={container}
          className="max-w-6xl mx-auto"
        >
          <motion.h2 variants={item} className="text-3xl font-bold text-center mb-12">
            Featured Projects
          </motion.h2>

          <motion.div variants={container} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.div key={project.title} variants={item}>
                <Card
                  className="h-full flex flex-col hover:shadow-lg transition-all duration-300 interactive"
                  ref={(el) => (cardRefs.current[index] = el)}
                  onMouseMove={(e) => handleMouseMove(e, index)}
                  onMouseLeave={() => handleMouseLeave(index)}
                  style={{
                    transformStyle: "preserve-3d",
                    backfaceVisibility: "hidden",
                  }}
                >
                  <CardHeader style={{ transform: "translateZ(20px)" }}>
                    <CardTitle className="text-gradient">{project.title}</CardTitle>
                    <CardDescription className="mt-2">{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow" style={{ transform: "translateZ(30px)" }}>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="bg-primary/10 hover:bg-primary/20">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter style={{ transform: "translateZ(40px)" }}>
                    <Button variant="outline" asChild className="w-full group bg-transparent">
                      <Link href={project.link} target="_blank" rel="noopener noreferrer">
                        <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-500 opacity-0 group-hover:opacity-10 transition-opacity" />
                        View Project{" "}
                        <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
