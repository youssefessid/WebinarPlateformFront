import type { Metadata } from "next"
import Link from "next/link"
import { SignInForm } from "@/components/auth/sign-in-form"

export const metadata: Metadata = {
  title: "Connexion",
  description: "Connectez-vous à votre compte",
}

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-primary to-secondary dark:from-white dark:to-white/80 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/3 top-1/4 w-72 h-72 bg-white/10 rounded-full mix-blend-overlay filter blur-xl animate-blob"></div>
        <div className="absolute right-1/3 bottom-1/4 w-72 h-72 bg-white/10 rounded-full mix-blend-overlay filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute left-1/2 bottom-1/2 w-72 h-72 bg-white/10 rounded-full mix-blend-overlay filter blur-xl animate-blob animation-delay-4000"></div>
      </div>
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px] z-10">
        <div className="flex flex-col space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-white">Bienvenue</h1>
          <p className="text-sm text-white/80">Entrez vos identifiants pour accéder à votre compte</p>
        </div>
        <div className="bg-white/20 backdrop-blur-lg rounded-lg p-8 shadow-xl border border-white/10">
          <SignInForm />
        </div>
        <p className="px-8 text-center text-sm text-white/80">
          Vous n'avez pas de compte ?{" "}
          <Link href="/signup" className="underline underline-offset-4 hover:text-white">
            S'inscrire
          </Link>
        </p>
      </div>
    </div>
  )
}

