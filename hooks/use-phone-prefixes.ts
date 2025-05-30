"use client"

import { useState, useEffect } from "react"

interface PhonePrefix {
  value: string
  displayValue: string
  label: string
}

export function usePhonePrefixes() {
  const [phonePrefixes, setPhonePrefixes] = useState<PhonePrefix[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPhonePrefixes = async () => {
      try {
        setIsLoading(true)
        setError(null)

        const response = await fetch("https://restcountries.com/v3.1/all?fields=name,idd,cca2")

        if (!response.ok) {
          throw new Error("Failed to fetch phone prefixes")
        }

        const data = await response.json()

        const formattedPrefixes = data
          .filter((country: any) => country.idd && country.idd.root)
          .map((country: any) => {
            const suffix = country.idd.suffixes && country.idd.suffixes.length === 1 ? country.idd.suffixes[0] : ""
            const phoneCode = `${country.idd.root}${suffix}`

            return {
              value: `${country.cca2}:${phoneCode}`,
              displayValue: phoneCode,
              label: `${phoneCode} (${country.name.common})`,
            }
          })
          .sort((a: any, b: any) => a.label.localeCompare(b.label))

        setPhonePrefixes(formattedPrefixes)
      } catch (err) {
        console.error("Error fetching phone prefixes:", err)
        setError("Failed to load phone prefixes")
        setPhonePrefixes([
          { value: "US:+1", displayValue: "+1", label: "+1 (United States)" },
          { value: "CA:+1", displayValue: "+1", label: "+1 (Canada)" },
          { value: "GB:+44", displayValue: "+44", label: "+44 (United Kingdom)" },
          { value: "FR:+33", displayValue: "+33", label: "+33 (France)" },
          { value: "DE:+49", displayValue: "+49", label: "+49 (Germany)" },
          { value: "TN:+216", displayValue: "+216", label: "+216 (Tunisia)" },
          { value: "AE:+971", displayValue: "+971", label: "+971 (United Arab Emirates)" },
          { value: "IN:+91", displayValue: "+91", label: "+91 (India)" },
        ])
      } finally {
        setIsLoading(false)
      }
    }

    fetchPhonePrefixes()
  }, [])

  return { phonePrefixes, isLoading, error }
}
