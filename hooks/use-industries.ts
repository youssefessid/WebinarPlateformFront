"use client"

import { useState, useEffect } from "react"

interface Industry {
  value: string
  label: string
}

export function useIndustries() {
  const [industries, setIndustries] = useState<Industry[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {

    const industryList: Industry[] = [
      { value: "technology", label: "Technology" },
      { value: "healthcare", label: "Healthcare" },
      { value: "finance", label: "Finance & Banking" },
      { value: "education", label: "Education" },
      { value: "retail", label: "Retail & E-commerce" },
      { value: "manufacturing", label: "Manufacturing" },
      { value: "media", label: "Media & Entertainment" },
      { value: "telecom", label: "Telecommunications" },
      { value: "energy", label: "Energy & Utilities" },
      { value: "transportation", label: "Transportation & Logistics" },
      { value: "hospitality", label: "Hospitality & Tourism" },
      { value: "construction", label: "Construction & Real Estate" },
      { value: "agriculture", label: "Agriculture" },
      { value: "nonprofit", label: "Non-profit & NGO" },
      { value: "government", label: "Government & Public Sector" },
      { value: "legal", label: "Legal Services" },
      { value: "consulting", label: "Consulting" },
      { value: "insurance", label: "Insurance" },
      { value: "pharma", label: "Pharmaceuticals" },
      { value: "automotive", label: "Automotive" },
      { value: "aerospace", label: "Aerospace & Defense" },
      { value: "food", label: "Food & Beverage" },
      { value: "fashion", label: "Fashion & Apparel" },
      { value: "sports", label: "Sports & Recreation" },
      { value: "arts", label: "Arts & Culture" },
    ]
    
    setIsLoading(true)
    setTimeout(() => {
      setIndustries(industryList)
      setIsLoading(false)
    }, 500)
  }, [])

  return { industries, isLoading, error }
}
