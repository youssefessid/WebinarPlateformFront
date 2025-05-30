"use client"

import { useState, useEffect } from "react"

interface Country {
  value: string
  label: string
}

export function useCountries() {
  const [countries, setCountries] = useState<Country[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setIsLoading(true)
        setError(null)

        const response = await fetch("https://restcountries.com/v3.1/all?fields=name,cca2")

        if (!response.ok) {
          throw new Error("Failed to fetch countries")
        }

        const data = await response.json()

        const formattedCountries = data
          .map((country: any) => ({
            value: country.cca2,
            label: country.name.common,
          }))
          .sort((a: Country, b: Country) => a.label.localeCompare(b.label))

        setCountries(formattedCountries)
      } catch (err) {
        console.error("Error fetching countries:", err)
        setError("Failed to load countries")
        setCountries([
          { value: "US", label: "United States" },
          { value: "GB", label: "United Kingdom" },
          { value: "CA", label: "Canada" },
          { value: "AU", label: "Australia" },
          { value: "FR", label: "France" },
          { value: "DE", label: "Germany" },
          { value: "TN", label: "Tunisia" },
        ])
      } finally {
        setIsLoading(false)
      }
    }

    fetchCountries()
  }, [])

  return { countries, isLoading, error }
}
