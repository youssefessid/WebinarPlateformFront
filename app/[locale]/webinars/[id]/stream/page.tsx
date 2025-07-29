import { notFound } from "next/navigation"
import type { Locale } from "@/types/locale"
import WebinarStreamRoom from "@/components/webinars/webinar-stream-room"

interface StreamPageProps {
  params: {
    locale: Locale
    id: string
  }
}

export default async function StreamPage({ params }: StreamPageProps) {
  const { locale, id } = params
  
  // Validate webinar ID
  if (!id || isNaN(Number(id))) {
    notFound()
  }
  
  return (
    <div className="min-h-screen">
      <WebinarStreamRoom 
        params={{
          webinarId: id,
          locale: locale
        }}
       />
    </div>
  )
}

// Optional: Add metadata
export async function generateMetadata({ params }: StreamPageProps) {
  return {
    title: `Live Stream - Webinar ${params.id}`,
    description: "Join the live webinar stream",
  }
}