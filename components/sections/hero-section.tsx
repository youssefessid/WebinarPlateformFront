"use client"

import Link from "next/link"
import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Users, Video, Calendar } from "lucide-react"
import { motion } from "framer-motion"

export function HeroSection({ locale }: { locale: Locale | undefined }) {

  const validLocale: Locale = locale || "en"
  const t = getTranslations(validLocale)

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
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 30 } },
  }

  return (
    <section className="relative overflow-hidden py-12 md:py-16 lg:py-20">
      <div className="container px-4">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <motion.div
            className="flex flex-col justify-center space-y-8"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.div className="space-y-4" variants={item}>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                <span className="text-primary">Expert</span> Webinars for
                <br />
                <span className="text-secondary">Professionals</span>
              </h1>
              <p className="max-w-[600px] text-lg text-muted-foreground">
                Discover, learn, and connect with industry experts through live and on-demand webinars across various
                professional domains.
              </p>
            </motion.div>

            <motion.div className="flex flex-wrap gap-4" variants={item}>
              <Button asChild size="lg" className="rounded-full px-6">
                <Link href={`/${validLocale}/webinars`}>
                  Explore Webinars
                  <span className="ml-2">→</span>
                </Link>
              </Button>
            </motion.div>

            <motion.div className="flex flex-wrap items-center gap-8 text-sm" variants={item}>
              <div className="flex items-center gap-2">
                <Video className="h-5 w-5 text-[#e6156e]" />
                <span className="text-sm font-medium">500+ Webinars</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-[#00d4b8]" />
                <span className="text-sm font-medium">50,000+ Professionals</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-[#7b2cbf]" />
                <span className="text-sm font-medium">Weekly New Content</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.2 }}
          >
            <div className="relative">
              <div className="relative aspect-video overflow-hidden rounded-xl shadow-2xl">
                <img
                  src="/placeholder.svg?height=720&width=1280"
                  alt="Webinar platform preview"
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent"></div>
                <motion.div
                  className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-gray-900/90 p-4 rounded-lg backdrop-blur-sm"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <h3 className="font-semibold text-lg">Next-Gen Web Development Techniques</h3>
                  <p className="text-sm text-muted-foreground">Live in 2 days • 3,500+ registered</p>
                </motion.div>
              </div>
              <motion.div
                className="absolute -top-6 -right-6 bg-[#00d4b8] text-white p-3 rounded-full shadow-lg"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.6, type: "spring" }}
              >
                <Video className="h-6 w-6" />
              </motion.div>
              <motion.div
                className="absolute -bottom-6 -left-6 bg-[#e6156e] text-white p-3 rounded-full shadow-lg"
                initial={{ scale: 0, rotate: 180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.7, type: "spring" }}
              >
                <Calendar className="h-6 w-6" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
