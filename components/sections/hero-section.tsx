"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Users, Video, Calendar } from "lucide-react"
import { motion } from "framer-motion"
import { getLatestWebinar } from "@/services/webinar-service"
import type { Webinar } from "@/types/webinar"
import { parseISO, differenceInDays } from "date-fns"

export function HeroSection({ locale }: { locale: Locale | undefined }) {
  const [latestWebinar, setLatestWebinar] = useState<Webinar | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const validLocale: Locale = locale || "en"
  const t = getTranslations(validLocale)

  useEffect(() => {
    const fetchLatestWebinar = async () => {
      try {
        const webinar = await getLatestWebinar()
        setLatestWebinar(webinar)
      } catch (error) {
        console.error("Error fetching latest webinar:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchLatestWebinar()
  }, [])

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

  const formatWebinarInfo = (webinar: Webinar) => {
    try {
      const startDate = webinar.startDate || webinar.scheduledDateTime || webinar.date
      if (!startDate) return { daysUntil: null, registeredCount: null }

      const webinarDate = parseISO(startDate)
      const now = new Date()
      const daysUntil = differenceInDays(webinarDate, now)

      return {
        daysUntil: daysUntil > 0 ? daysUntil : 0,
        registeredCount: webinar.attendees || 0,
      }
    } catch (error) {
      console.error("Error formatting webinar info:", error)
      return { daysUntil: null, registeredCount: null }
    }
  }

  const getWebinarImageUrl = (webinar: Webinar | null) => {
    if (!webinar) return null

    return webinar.thumbnailImageUrl || webinar.thumbnail || webinar.imageUrl || null
  }

  const webinarInfo = latestWebinar ? formatWebinarInfo(latestWebinar) : { daysUntil: null, registeredCount: null }
  const webinarImageUrl = getWebinarImageUrl(latestWebinar)


  const imageUrl = webinarImageUrl 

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
                <span className="text-[#e6156e]">Expert</span> {t.hero.title}
                <br />
              </h1>
            </motion.div>

            <motion.div className="flex flex-wrap gap-4" variants={item}>
              <Button asChild size="lg" className="rounded-full px-6 bg-[#00d4b8] hover:bg-[#c01159]">
                <Link href={`/${validLocale}/webinars`}>   
                  {t.navigation.webinars}
                  <span className="ml-2">→</span>
                </Link>
              </Button>
            </motion.div>

            <motion.div className="flex flex-wrap items-center gap-8 text-sm" variants={item}>
              <div className="flex items-center gap-2">
                <Video className="h-5 w-5 text-[#e6156e]" />
                <span className="text-sm font-medium">500+ {t.hero.stats.webinars}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-[#00d4b8]" />
                <span className="text-sm font-medium">50,000+ {t.hero.stats.participants}</span>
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
              <div className="relative aspect-video overflow-hidden rounded-xl shadow-2xl bg-gray-100">
                {isLoading ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
                  </div>
                ) : (
                  <>
                    <img
                      src={imageUrl || "/placeholder.svg?height=400&width=600&text=Webinar+Preview"}
                      alt={latestWebinar?.title || "Webinar preview"}
                      className="object-cover w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent"></div>
                    <motion.div
                      className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-gray-900/90 p-4 rounded-lg backdrop-blur-sm"
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <h3 className="font-semibold text-lg">{latestWebinar?.title || "Advanced AI Techniques"}</h3>
                      <p className="text-sm text-muted-foreground">
                        {webinarInfo.daysUntil !== null
                          ? `Live in ${webinarInfo.daysUntil} days • ${webinarInfo.registeredCount}+ registered`
                          : "Live soon • Join now"}
                      </p>
                    </motion.div>
                  </>
                )}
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
