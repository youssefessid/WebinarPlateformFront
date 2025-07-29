"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, Mail, CheckCircle } from "lucide-react"
import { newsletterService } from "@/services/newsletter-service"
import { toast } from "@/hooks/use-toast"

export function UnsubscribeForm() {
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isUnsubscribed, setIsUnsubscribed] = useState(false)

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const handleUnsubscribe = async (e: React.FormEvent) => {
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
      const result = await newsletterService.unsubscribe(email)

      if (result.success) {
        setIsUnsubscribed(true)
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

  if (isUnsubscribed) {
    return (
      <Card className="max-w-md mx-auto">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
            <h3 className="text-lg font-semibold">Désinscription réussie</h3>
            <p className="text-muted-foreground">Vous avez été désinscrit de notre newsletter avec succès.</p>
            <Button onClick={() => setIsUnsubscribed(false)} variant="outline">
              Revenir au formulaire
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Se désinscrire de la newsletter</CardTitle>
        <CardDescription>Entrez votre adresse email pour vous désinscrire de notre newsletter</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleUnsubscribe} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="email"
              placeholder="votre@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              className="pl-10"
              required
            />
          </div>

          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Désinscription en cours...
              </>
            ) : (
              "Se désinscrire"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
