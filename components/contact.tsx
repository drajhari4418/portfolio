"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Mail, Linkedin, Phone, Copy, ExternalLink, Calendar, MessageCircle, Clock } from "lucide-react"

export default function Contact() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [copiedEmail, setCopiedEmail] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("dushyantkaushik12@gmail.com")
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch (err) {
      console.error("Failed to copy email:", err)
    }
  }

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

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      description: "Best for detailed project discussions",
      value: "dushyantkaushik12@gmail.com",
      action:
        "mailto:dushyantkaushik12@gmail.com?subject=Project Discussion - Portfolio Contact&body=Hi Dushyant,%0D%0A%0D%0AI found your portfolio and would like to discuss a project opportunity.%0D%0A%0D%0AProject Details:%0D%0A- %0D%0A- %0D%0A- %0D%0A%0D%0ABest regards,",
      buttonText: "Send Email",
      color: "blue",
    },
    {
      icon: Phone,
      title: "Phone",
      description: "Quick calls and urgent discussions",
      value: "+91 7982313664",
      action: "tel:+917982313664",
      buttonText: "Call Now",
      color: "green",
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      description: "Professional networking and connections",
      value: "linkedin.com/in/dushyantkaushik",
      action: "https://linkedin.com/in/dushyantkaushik",
      buttonText: "Connect",
      color: "purple",
      external: true,
    },
  ]

  return (
    <section id="contact" className="py-20">
      <div className="container px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={container}
          className="max-w-6xl mx-auto"
        >
          <motion.h2 variants={item} className="text-3xl font-bold text-center mb-4">
            Let's Work Together
          </motion.h2>
          <motion.p variants={item} className="text-lg text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Ready to bring your project to life? I'm available for new opportunities and would love to discuss how I can
            help you build something amazing.
          </motion.p>

          {/* Contact Methods Grid */}
          <motion.div variants={container} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {contactMethods.map((method, index) => (
              <motion.div key={method.title} variants={item}>
                <Card className="h-full hover:shadow-lg transition-all duration-300 group">
                  <CardHeader className="text-center">
                    <div
                      className={`mx-auto w-12 h-12 rounded-full bg-${method.color}-100 dark:bg-${method.color}-900/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <method.icon className={`h-6 w-6 text-${method.color}-600 dark:text-${method.color}-400`} />
                    </div>
                    <CardTitle className="text-xl">{method.title}</CardTitle>
                    <CardDescription>{method.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center space-y-4">
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-sm font-mono bg-muted px-2 py-1 rounded">{method.value}</span>
                      {method.title === "Email" && (
                        <Button variant="ghost" size="sm" onClick={copyEmail} className="h-6 w-6 p-0">
                          <Copy className="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                    <Button asChild className="w-full">
                      <a
                        href={method.action}
                        target={method.external ? "_blank" : undefined}
                        rel={method.external ? "noopener noreferrer" : undefined}
                      >
                        {method.buttonText}
                        {method.external && <ExternalLink className="ml-2 h-4 w-4" />}
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Availability & Response Info */}
          <motion.div variants={container} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <motion.div variants={item}>
              <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <CardTitle className="text-green-800 dark:text-green-200">Available for New Projects</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-green-700 dark:text-green-300 mb-4">
                    I'm currently accepting new projects and would love to hear about your requirements.
                  </p>
                  <div className="space-y-2 text-sm text-green-600 dark:text-green-400">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>Response time: Within 24 hours</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>Available: Monday - Saturday</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={item}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Location & Timezone
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="font-medium">Delhi NCR, India</p>
                      <p className="text-sm text-muted-foreground">UTC +5:30 (IST)</p>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <p>Open to remote work globally</p>
                      <p>Flexible with different time zones</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          {/* What to Include Section */}
          <motion.div variants={item}>
            <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="text-blue-800 dark:text-blue-200 flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  What to Include in Your Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">Project Details</h4>
                    <ul className="space-y-1 text-sm text-blue-600 dark:text-blue-400">
                      <li>• Project scope and requirements</li>
                      <li>• Technology preferences</li>
                      <li>• Timeline and budget range</li>
                      <li>• Team size and collaboration style</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">About You</h4>
                    <ul className="space-y-1 text-sm text-blue-600 dark:text-blue-400">
                      <li>• Company/organization name</li>
                      <li>• Your role in the project</li>
                      <li>• Preferred communication method</li>
                      <li>• Any specific questions</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Copy Success Message */}
          {copiedEmail && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50"
            >
              Email copied to clipboard!
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
