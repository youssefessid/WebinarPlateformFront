"use client"

import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Check } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export function Newsletter({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)

  return (
    <section className="container px-4 py-12 md:py-16">
      <motion.div
        className="overflow-hidden rounded-xl bg-gradient-to-r from-primary to-accent"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="grid gap-8 p-8 md:grid-cols-2 md:p-12">
          <motion.div
            className="space-y-6 text-white"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {t.newsletter.communityTitle || "Join Our Community of Professionals"}
            </h2>
            <p className="text-lg opacity-90">
              {t.newsletter.communityDescription ||
                "Subscribe to our newsletter to get updates on upcoming webinars, exclusive content, and special offers."}
            </p>

            <motion.ul
              className="space-y-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1,
                    delayChildren: 0.3,
                  },
                },
              }}
            >
              <motion.li
                className="flex items-center gap-2"
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0 },
                }}
              >
                <Check className="h-5 w-5 text-secondary" />
                <span>{t.newsletter.weeklyRecommendations || "Weekly webinar recommendations"}</span>
              </motion.li>
              <motion.li
                className="flex items-center gap-2"
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0 },
                }}
              >
                <Check className="h-5 w-5 text-secondary" />
                <span>{t.newsletter.earlyAccess || "Early access to limited-seat events"}</span>
              </motion.li>
              <motion.li
                className="flex items-center gap-2"
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0 },
                }}
              >
                <Check className="h-5 w-5 text-secondary" />
                <span>{t.newsletter.exclusiveContent || "Exclusive content from industry experts"}</span>
              </motion.li>
            </motion.ul>
          </motion.div>

          <motion.div
            className="flex flex-col justify-center rounded-lg bg-white/10 p-6 backdrop-blur-sm"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white">
                {t.newsletter.subscribeTitle || "Subscribe to Our Newsletter"}
              </h3>
              <div className="space-y-2">
                <Input
                  type="email"
                  placeholder={t.newsletter.enterEmail || "Enter your email"}
                  className="h-12 bg-white/20 text-white placeholder:text-white/70"
                />
                <Button className="w-full h-12 bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                  {t.newsletter.subscribe || "Subscribe"}
                </Button>
              </div>
              <p className="text-center text-sm text-white/70">
                {t.newsletter.agreeToTerms || "By subscribing, you agree to our"}{" "}
                <Link href={`/${locale}/privacy`} className="underline">
                  {t.footer.privacy}
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
