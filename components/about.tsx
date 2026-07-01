"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

export default function About() {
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

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={container}
          className="max-w-4xl mx-auto"
        >
          <motion.h2 variants={item} className="text-3xl font-bold text-center mb-12">
            About Me
          </motion.h2>

          <motion.div variants={item}>
            <Card className="mb-8">
              <CardContent className="pt-6">
                <p className="text-lg leading-relaxed mb-6">
                  ERP Functional Executive with hands-on experience managing ERP-driven business operations, including work orders, purchase orders, quality checks, and invoice processes. Experienced in ERP implementation, end-user training, process monitoring, and cross-functional collaboration to improve operational efficiency.
                </p>
                <p className="text-lg leading-relaxed mb-6">
                  Skilled in coordinating with IT teams for ERP deployment, troubleshooting system issues, and ensuring smooth workflow execution. Strong understanding of database administration concepts gained through professional internship experience. Proficient in DigiSecERP, SQL, and various business process management tools.
                </p>
                <p className="text-lg leading-relaxed">
                  Known for problem-solving abilities, team collaboration, and commitment to continuous process improvement. Dedicated to driving organizational growth and efficiency through operational excellence and technical expertise.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={item}>
            <h3 className="text-xl font-semibold mb-4">Core Competencies</h3>
            <div className="flex flex-wrap gap-2 mb-8">
              <Badge variant="secondary" className="text-sm py-1 px-3">
                ERP Administration
              </Badge>
              <Badge variant="secondary" className="text-sm py-1 px-3">
                ERP Functional Support
              </Badge>
              <Badge variant="secondary" className="text-sm py-1 px-3">
                Business Process Management
              </Badge>
              <Badge variant="secondary" className="text-sm py-1 px-3">
                Database Administration
              </Badge>
              <Badge variant="secondary" className="text-sm py-1 px-3">
                User Training & Support
              </Badge>
              <Badge variant="secondary" className="text-sm py-1 px-3">
                Technical Troubleshooting
              </Badge>
              <Badge variant="secondary" className="text-sm py-1 px-3">
                Quality Assurance
              </Badge>
              <Badge variant="secondary" className="text-sm py-1 px-3">
                Process Optimization
              </Badge>
              <Badge variant="secondary" className="text-sm py-1 px-3">
                Project Coordination
              </Badge>
              <Badge variant="secondary" className="text-sm py-1 px-3">
                Operational Excellence
              </Badge>
              <Badge variant="secondary" className="text-sm py-1 px-3">
                Team Collaboration
              </Badge>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
