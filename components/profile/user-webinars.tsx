"use client"

import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"
import { getWebinarById } from "@/lib/webinars"
import { WebinarCard } from "@/components/webinars/webinar-card"
import { useAuth } from "@/components/providers/auth-provider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function UserWebinars({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)
  const { user } = useAuth()

  if (!user) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium">Please sign in to view your webinars</h3>
      </div>
    )
  }

  const registeredWebinars = user.registeredWebinars.map((id) => getWebinarById(id)).filter(Boolean)

  const upcomingWebinars = registeredWebinars.filter((webinar) => webinar?.status === "upcoming")
  const pastWebinars = registeredWebinars.filter((webinar) => webinar?.status === "replay")

  if (registeredWebinars.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium">{t.profile.noWebinars}</h3>
      </div>
    )
  }

  return (
    <Tabs defaultValue="upcoming" className="w-full">
      <TabsList className="grid w-full max-w-md grid-cols-2">
        <TabsTrigger value="upcoming">{t.webinars.upcoming}</TabsTrigger>
        <TabsTrigger value="past">{t.webinars.replays}</TabsTrigger>
      </TabsList>

      <TabsContent value="upcoming" className="mt-6">
        {upcomingWebinars.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">You don't have any upcoming webinars</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingWebinars.map((webinar) => (
              <WebinarCard key={webinar?.id} webinar={webinar!} locale={locale} />
            ))}
          </div>
        )}
      </TabsContent>

      <TabsContent value="past" className="mt-6">
        {pastWebinars.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">You don't have any past webinars</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pastWebinars.map((webinar) => (
              <WebinarCard key={webinar?.id} webinar={webinar!} locale={locale} />
            ))}
          </div>
        )}
      </TabsContent>
    </Tabs>
  )
}
