"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play, Repeat } from "lucide-react"

const replays = [
  {
    id: 1,
    title: "Advanced React Patterns",
    description: "Deep dive into advanced React patterns and best practices",
    date: "2024-02-15T10:00:00",
    category: "Development",
    speaker: "Alex Johnson",
    thumbnail: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?q=80&w=2070&auto=format&fit=crop",
    duration: "1h 30m",
    views: 1234,
  },
  {
    id: 2,
    title: "SEO Optimization Techniques",
    description: "Learn the latest SEO techniques to improve your website ranking",
    date: "2024-02-10T14:00:00",
    category: "Marketing",
    speaker: "Sarah Wilson",
    thumbnail: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=2074&auto=format&fit=crop",
    duration: "1h 15m",
    views: 892,
  },
  {
    id: 3,
    title: "Design Systems Workshop",
    description: "Create and maintain scalable design systems",
    date: "2024-02-08T11:00:00",
    category: "Design",
    speaker: "Michael Brown",
    thumbnail: "https://images.unsplash.com/photo-1613909207039-6b173b755cc1?q=80&w=2069&auto=format&fit=crop",
    duration: "2h",
    views: 567,
  },
]

interface ReplaySectionProps {
  selectedCategory: string | null
}

export function ReplaySection({ selectedCategory }: ReplaySectionProps) {
  const filteredReplays = selectedCategory ? replays.filter((replay) => replay.category === selectedCategory) : replays

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {filteredReplays.map((replay) => (
        <Card key={replay.id} className="overflow-hidden group bg-card flex flex-col">
          <div className="aspect-video relative">
            <Image
              src={replay.thumbnail || "/placeholder.svg"}
              alt={replay.title}
              fill
              className="object-cover transition-transform group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Play className="h-12 w-12 text-white" />
            </div>
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <Badge
                variant="secondary"
                className="bg-secondary text-secondary-foreground dark:bg-white dark:text-black"
              >
                {replay.category}
              </Badge>
              <div className="bg-muted rounded-full p-1">
                <Repeat className="h-4 w-4 text-muted-foreground" />
              </div>
            </div>
            <span className="absolute top-4 right-4 text-sm text-white bg-muted px-2 py-1 rounded">
              {replay.duration}
            </span>
          </div>
          <CardHeader className="flex-none">
            <CardTitle className="line-clamp-2 text-foreground">{replay.title}</CardTitle>
            <CardDescription className="line-clamp-2">{replay.description}</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Presented by {replay.speaker}</p>
              <p className="text-sm text-muted-foreground">{replay.views.toLocaleString()} views</p>
            </div>
          </CardContent>
          <CardFooter className="pt-6">
            <Button
              variant="secondary"
              className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 dark:bg-white dark:text-black dark:hover:bg-white/90"
              asChild
            >
              <Link href={`/replay/${replay.id}`}>Watch Replay</Link>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}

