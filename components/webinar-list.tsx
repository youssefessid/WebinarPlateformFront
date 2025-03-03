"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Users } from "lucide-react"

const webinars = [
  {
    id: 1,
    title: "Modern Web Development with Next.js",
    description: "Learn the latest features and best practices in Next.js 14",
    date: "2024-03-15T10:00:00",
    category: "Development",
    speaker: "John Doe",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop",
    registeredUsers: 234,
  },
  {
    id: 2,
    title: "Digital Marketing in 2024",
    description: "Master the latest digital marketing techniques and strategies",
    date: "2024-03-20T14:00:00",
    category: "Marketing",
    speaker: "Jane Smith",
    thumbnail: "https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=2069&auto=format&fit=crop",
    registeredUsers: 189,
  },
  {
    id: 3,
    title: "UI/UX Design Fundamentals",
    description: "Create beautiful and functional user interfaces",
    date: "2024-03-22T15:00:00",
    category: "Design",
    speaker: "Mike Johnson",
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop",
    registeredUsers: 156,
  },
]

interface WebinarListProps {
  selectedCategory: string | null
}

export function WebinarList({ selectedCategory }: WebinarListProps) {
  const filteredWebinars = selectedCategory
    ? webinars.filter((webinar) => webinar.category === selectedCategory)
    : webinars

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const options: Intl.DateTimeFormatOptions = {
      weekday: "long",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }
    return date.toLocaleDateString("en-US", options)
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {filteredWebinars.map((webinar) => (
        <Card key={webinar.id} className="overflow-hidden group bg-card flex flex-col">
          <div className="aspect-video relative">
            <Image
              src={webinar.thumbnail || "/placeholder.svg"}
              alt={webinar.title}
              fill
              className="object-cover transition-transform group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <Badge
              variant="secondary"
              className="absolute top-4 left-4 bg-secondary text-secondary-foreground dark:bg-white dark:text-black"
            >
              {webinar.category}
            </Badge>
          </div>
          <CardHeader className="flex-none">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <Calendar className="h-4 w-4" />
              <time>{formatDate(webinar.date)}</time>
            </div>
            <CardTitle className="line-clamp-2 text-foreground">{webinar.title}</CardTitle>
            <CardDescription className="line-clamp-2">{webinar.description}</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Presented by {webinar.speaker}</p>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                {webinar.registeredUsers}
              </div>
            </div>
          </CardContent>
          <CardFooter className="pt-6">
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90" asChild>
              <Link href={`/webinar/${webinar.id}`}>Register Now</Link>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}

