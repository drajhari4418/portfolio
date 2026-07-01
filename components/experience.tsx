"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BriefcaseIcon, CalendarIcon, MapPin } from "lucide-react"

export default function Experience() {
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

  const achievements = [
    "Responsible for managing ERP-based business operations across multiple departments.",
    "Handled work orders, purchase orders, quality inspections, and invoicing processes within the ERP system.",
    "Implemented DigiSecERP modules and coordinated with technical teams during deployment activities.",
    "Provided end-user training and ongoing support to improve ERP adoption and productivity.",
    "Monitored operational workflows and maintained process accuracy through ERP reporting and tracking.",
    "Collaborated with stakeholders to identify process improvements and optimize system usage.",
    "Participated in troubleshooting activities and ensured timely resolution of ERP-related issues.",
  ]

  const highlights = [
    "Successfully participated in DigiSecERP implementation and deployment activities.",
    "Provided ERP training and support to end users across departments.",
    "Contributed to improved operational efficiency through accurate ERP process management.",
    "Supported smooth execution of work orders, purchase orders, quality checks, and invoicing workflows.",
  ]

  const technologies = [
    "DigiSecERP",
    "SQL",
    "Database Administration",
    "Windows",
    "Cypress Testing",
  ]

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="container px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={container}
          className="max-w-6xl mx-auto"
        >
          <motion.h2 variants={item} className="text-3xl font-bold text-center mb-12">
            Professional Experience
          </motion.h2>

          <motion.div variants={item}>
            <Card>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <BriefcaseIcon className="h-5 w-5 text-primary" />
                    <CardTitle>ERP Functional Executive</CardTitle>
                  </div>
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">January 2024 – Present</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>Delhi NCR, India</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Key Responsibilities */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Key Responsibilities</h4>
                  <ul className="space-y-2 list-disc pl-5">
                    {achievements.map((achievement, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                      >
                        {achievement}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Key Highlights */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Key Highlights</h4>
                  <ul className="space-y-2 list-disc pl-5">
                    {highlights.map((highlight, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ duration: 0.6, delay: (achievements.length + index) * 0.1 }}
                        className="text-primary font-medium"
                      >
                        {highlight}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Technologies Used */}
                <div className="pt-6 border-t border-border">
                  <h4 className="text-lg font-semibold mb-4">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {technologies.map((tech, index) => (
                      <motion.div
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                        transition={{ delay: 0.1 * index + 0.5 }}
                      >
                        <Badge variant="secondary">{tech}</Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
