"use client"

import type React from "react"

import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Check, Loader2, Mail } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useState } from "react"
import { newsletterService } from "@/services/newsletter-service"
import { toast } from "@/hooks/use-toast"

export function Newsletter({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSubscribed, setIsSubscribed] = useState(false)

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email.trim()) {
      toast({
        title: "Erreur",
        description: "Veuillez saisir votre adresse email",
        variant: "destructive",
      })
      return
    }

    if (!validateEmail(email)) {
      toast({
        title: "Erreur",
        description: "Veuillez saisir une adresse email valide",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      const result = await newsletterService.subscribe(email)

      if (result.success) {
        setIsSubscribed(true)
        setEmail("")
        toast({
          title: "Succès !",
          description: result.message,
          variant: "default",
        })
      } else {
        toast({
          title: "Erreur",
          description: result.message,
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur inattendue s'est produite",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (isSubscribed) {
    return (
      <section className="container px-4 py-12 md:py-16">
        <motion.div
          className="overflow-hidden rounded-xl bg-gradient-to-r from-green-500 to-emerald-600"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col items-center justify-center p-8 md:p-12 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mb-6"
            >
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Check className="h-8 w-8 text-white" />
              </div>
            </motion.div>

            <motion.h2
              className="text-3xl font-bold text-white mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Merci pour votre inscription !
            </motion.h2>

            <motion.p
              className="text-lg text-white/90 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Vous recevrez bientôt nos dernières actualités et webinaires exclusifs.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
              <Button
                onClick={() => setIsSubscribed(false)}
                variant="outline"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                S'inscrire avec un autre email
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </section>
    )
  }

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
              {t.newsletter.communityTitle || "Rejoignez Notre Communauté"}
            </h2>
            <p className="text-lg opacity-90">
              {t.newsletter.communityDescription ||
                "Inscrivez-vous à notre newsletter pour recevoir les dernières actualités sur nos webinaires, du contenu exclusif et des offres spéciales."}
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
                <span>{t.newsletter.weeklyRecommendations || "Recommandations hebdomadaires de webinaires"}</span>
              </motion.li>
              <motion.li
                className="flex items-center gap-2"
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0 },
                }}
              >
                <Check className="h-5 w-5 text-secondary" />
                <span>{t.newsletter.earlyAccess || "Accès anticipé aux événements à places limitées"}</span>
              </motion.li>
              <motion.li
                className="flex items-center gap-2"
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0 },
                }}
              >
                <Check className="h-5 w-5 text-secondary" />
                <span>{t.newsletter.exclusiveContent || "Contenu exclusif d'experts de l'industrie"}</span>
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
            <form onSubmit={handleSubscribe} className="space-y-4">
              <h3 className="text-2xl font-bold text-white">
                {t.newsletter.subscribeTitle || "Inscrivez-vous à Notre Newsletter"}
              </h3>

              <div className="space-y-2">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/70" />
                  <Input
                    type="email"
                    placeholder={t.newsletter.enterEmail || "Entrez votre email"}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    className="h-12 pl-10 bg-white/20 text-white placeholder:text-white/70 border-white/30 focus:border-white/50"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-12 bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Inscription en cours...
                    </>
                  ) : (
                    t.newsletter.subscribe || "S'inscrire"
                  )}
                </Button>
              </div>

              <p className="text-center text-sm text-white/70">
                {t.newsletter.agreeToTerms || "En vous inscrivant, vous acceptez notre"}{" "}
                <Link href={`/${locale}/privacy`} className="underline hover:text-white">
                  {t.footer?.privacy || "politique de confidentialité"}
                </Link>
              </p>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
