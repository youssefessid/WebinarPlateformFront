"use client"

import { useAuth } from "@/components/providers/auth-provider"
import { useRouter } from "next/navigation"
import type React from "react"

interface WebinarDetailsProps {
  title: string
  description: string
  date: string
  time: string
  speaker: string
  registrationLink: string
  locale: string
}

const WebinarDetails: React.FC<WebinarDetailsProps> = ({
  title,
  description,
  date,
  time,
  speaker,
  registrationLink,
  locale,
}) => {
  const { user } = useAuth()
  const router = useRouter()

  const handleRegisterClick = (e: React.MouseEvent) => {
    if (!user) {
      e.preventDefault()
      router.push(`/${locale}/sign-in`)
    }
  }

  return (
    <div>
      <h1>{title}</h1>
      <p>{description}</p>
      <p>Date: {date}</p>
      <p>Time: {time}</p>
      <p>Speaker: {speaker}</p>
      <a href={registrationLink} onClick={handleRegisterClick}>
        Register Now
      </a>
    </div>
  )
}

export default WebinarDetails
