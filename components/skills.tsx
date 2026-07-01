"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    title: "ERP Platforms",
    skills: ["DigiSecERP"],
  },
  {
    title: "Database Tools",
    skills: ["SQL", "Database Administration"],
  },
  {
    title: "Business Processes",
    skills: ["Work Orders", "Purchase Orders", "Quality Checks", "Invoices"],
  },
  {
    title: "Support Skills",
    skills: ["User Training", "Technical Support", "Troubleshooting"],
  },
  {
    title: "Project Skills",
    skills: ["Process Monitoring", "ERP Implementation", "Cypress Testing", "Team Collaboration"],
  },
  {
    title: "Operating Systems",
    skills: ["Windows"],
  },
]

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: false,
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

  return (
    <section id="skills" className="py-20">
      <div className="container px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={container}
          className="max-w-6xl mx-auto"
        >
          <motion.h2 variants={item} className="text-3xl font-bold text-center mb-12">
            Technical Skills
          </motion.h2>

          <motion.div variants={container} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                variants={item}
                whileHover={{
                  scale: 1.03,
                  transition: { duration: 0.2 },
                }}
              >
                <Card className="backdrop-blur-sm bg-background/80 border-primary/20 hover:border-primary/50 transition-colors h-full">
                  <CardHeader>
                    <CardTitle className="text-gradient">{category.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="bg-primary/10 hover:bg-primary/20 transition-all duration-300 hover:scale-105 interactive"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
