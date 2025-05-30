import type { Webinar, WebinarCategory } from "@/types/webinar"

// Mock data for webinars
const webinars: Webinar[] = [
  {
    id: "1",
    title: "Modern Frontend Development with Next.js",
    description:
      "Learn how to build modern web applications with Next.js, React, and TypeScript. We'll cover the latest features and best practices.",
    speaker: {
      name: "Sarah Johnson",
      title: "Senior Frontend Engineer",
      company: "TechCorp",
      avatar: "/placeholder.svg?height=100&width=100",
    },
    date: "2024-06-15T14:00:00Z",
    duration: 60,
    category: "development",
    status: "upcoming",
    thumbnail: "/placeholder.svg?height=400&width=600",
    attendees: 245,
    language: "en",
  },
  {
    id: "2",
    title: "Digital Marketing Strategies for 2024",
    description:
      "Discover the latest digital marketing strategies that are working in 2024. From social media to SEO, we'll cover it all.",
    speaker: {
      name: "Michael Chen",
      title: "Marketing Director",
      company: "GrowthLabs",
      avatar: "/placeholder.svg?height=100&width=100",
    },
    date: "2024-06-20T15:30:00Z",
    duration: 90,
    category: "marketing",
    status: "upcoming",
    thumbnail: "/placeholder.svg?height=400&width=600",
    attendees: 312,
    language: "both",
  },
  {
    id: "3",
    title: "UI/UX Design Principles",
    description:
      "Learn the fundamental principles of UI/UX design and how to apply them to create better user experiences.",
    speaker: {
      name: "Emma Rodriguez",
      title: "Lead Designer",
      company: "DesignWorks",
      avatar: "/placeholder.svg?height=100&width=100",
    },
    date: "2024-06-10T13:00:00Z",
    duration: 75,
    category: "design",
    status: "replay",
    thumbnail: "/placeholder.svg?height=400&width=600",
    attendees: 189,
    language: "en",
  },
  {
    id: "4",
    title: "Data Analysis with Python",
    description:
      "A comprehensive guide to data analysis using Python. We'll cover pandas, numpy, and visualization libraries.",
    speaker: {
      name: "David Kim",
      title: "Data Scientist",
      company: "DataInsights",
      avatar: "/placeholder.svg?height=100&width=100",
    },
    date: "2024-06-12T16:00:00Z",
    duration: 120,
    category: "data",
    status: "replay",
    thumbnail: "/placeholder.svg?height=400&width=600",
    attendees: 276,
    language: "en",
  },
  {
    id: "5",
    title: "Business Strategy for Startups",
    description: "Learn how to develop and implement effective business strategies for your startup.",
    speaker: {
      name: "Jessica Lee",
      title: "Startup Consultant",
      company: "LaunchPad",
      avatar: "/placeholder.svg?height=100&width=100",
    },
    date: "2024-06-25T14:30:00Z",
    duration: 90,
    category: "business",
    status: "upcoming",
    thumbnail: "/placeholder.svg?height=400&width=600",
    attendees: 156,
    language: "en",
  },
  {
    id: "6",
    title: "Productivity Hacks for Remote Work",
    description: "Discover practical tips and tools to boost your productivity while working remotely.",
    speaker: {
      name: "Thomas Wilson",
      title: "Productivity Coach",
      company: "WorkSmart",
      avatar: "/placeholder.svg?height=100&width=100",
    },
    date: "2024-06-18T15:00:00Z",
    duration: 60,
    category: "productivity",
    status: "upcoming",
    thumbnail: "/placeholder.svg?height=400&width=600",
    attendees: 203,
    language: "both",
  },
  {
    id: "7",
    title: "Introduction to Blockchain Development",
    description:
      "An introduction to blockchain technology and how to start developing applications on blockchain platforms.",
    speaker: {
      name: "Alex Morgan",
      title: "Blockchain Developer",
      company: "ChainTech",
      avatar: "/placeholder.svg?height=100&width=100",
    },
    date: "2024-06-30T16:30:00Z",
    duration: 120,
    category: "development",
    status: "upcoming",
    thumbnail: "/placeholder.svg?height=400&width=600",
    attendees: 178,
    language: "en",
  },
  {
    id: "8",
    title: "Social Media Marketing Masterclass",
    description: "A comprehensive masterclass on social media marketing strategies across all major platforms.",
    speaker: {
      name: "Sophia Garcia",
      title: "Social Media Strategist",
      company: "SocialBoost",
      avatar: "/placeholder.svg?height=100&width=100",
    },
    date: "2024-06-22T13:30:00Z",
    duration: 90,
    category: "marketing",
    status: "upcoming",
    thumbnail: "/placeholder.svg?height=400&width=600",
    attendees: 289,
    language: "fr",
  },
]

export function getAllWebinars(): Webinar[] {
  return webinars
}

export function getWebinarById(id: string): Webinar | undefined {
  return webinars.find((webinar) => webinar.id === id)
}

export function getWebinarsByCategory(category: WebinarCategory): Webinar[] {
  return webinars.filter((webinar) => webinar.category === category)
}

export function getWebinarsByStatus(status: "upcoming" | "live" | "replay"): Webinar[] {
  return webinars.filter((webinar) => webinar.status === status)
}

export function getRelatedWebinars(category: WebinarCategory, currentId: string): Webinar[] {
  return webinars.filter((webinar) => webinar.category === category && webinar.id !== currentId).slice(0, 3)
}
