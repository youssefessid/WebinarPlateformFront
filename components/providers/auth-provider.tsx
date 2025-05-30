"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import type { User } from "@/types/user"
import { isAuthenticated, getUserData, clearAuthTokens, getUserFromToken, storeUserData } from "@/lib/auth"
import { login, register, logout, fetchAndStoreUserData } from "@/services/auth"
import { registerForWebinar } from "@/services/user-service"

interface AuthContextType {
  user: User | null
  signIn: (email: string, password: string) => Promise<boolean>
  signUp: (userData: Partial<User>) => Promise<boolean>
  signOut: () => Promise<void>
  isLoading: boolean
  registerForWebinar: (webinarId: string) => Promise<boolean>
  refreshUserData: () => Promise<User | null>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()
  const locale = pathname?.split("/")[1] || "en"

  useEffect(() => {
    const checkAuth = async () => {
      setIsLoading(true)

      try {
        if (isAuthenticated()) {
          const storedUser = getUserData()
          if (storedUser) {
            setUser(storedUser)
          } else {
            const tokenUser = getUserFromToken()
            if (tokenUser) {
              setUser(tokenUser)
              storeUserData(tokenUser)

              fetchAndStoreUserData()
                .then((userData) => {
                  if (userData) {
                    setUser(userData)
                  }
                })
                .catch(console.error)
            } else {
              clearAuthTokens()
            }
          }
        }
      } catch (error) {
        console.error("Auth check error:", error)
        clearAuthTokens()
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [])

  const refreshUserData = async (): Promise<User | null> => {
    try {
      const userData = await fetchAndStoreUserData()
      if (userData) {
        setUser(userData)
        return userData
      }

      const storedUser = getUserData()
      if (storedUser) {
        setUser(storedUser)
        return storedUser
      }

      return null
    } catch (error) {
      console.error("Error refreshing user data:", error)

      const storedUser = getUserData()
      if (storedUser) {
        setUser(storedUser)
        return storedUser
      }

      return null
    }
  }

  const signIn = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    try {
      const authResponse = await login(email, password)
      console.log("Auth response:", authResponse)

      const tokenUser = getUserFromToken()
      if (tokenUser) {
        console.log("User from token:", tokenUser)
        setUser(tokenUser)
        storeUserData(tokenUser)

        try {
          const userData = await fetchAndStoreUserData()
          if (userData) {
            console.log("User data fetched:", userData)
            setUser(userData)
          }
        } catch (fetchError) {
          console.error("Error fetching user data after login:", fetchError)
        }

        setIsLoading(false)
        return true
      } else {
        console.error("Failed to get user from token")
        setIsLoading(false)
        return false
      }
    } catch (error) {
      console.error("Sign in error:", error)
      setIsLoading(false)
      return false
    }
  }

  const signUp = async (userData: Partial<User>): Promise<boolean> => {
    setIsLoading(true)

    try {
      const authResponse = await register(userData)
      console.log("Auth response:", authResponse)
      const tokenUser = getUserFromToken()
      if (tokenUser) {
        console.log("User from token:", tokenUser)
        setUser(tokenUser)
        storeUserData(tokenUser)
        try {
          const userData = await fetchAndStoreUserData()
          if (userData) {
            console.log("User data fetched:", userData)
            setUser(userData)
          }
        } catch (fetchError) {
          console.error("Error fetching user data after registration:", fetchError)
        }

        setIsLoading(false)
        return true
      } else {
        console.error("Failed to get user from token")
        setIsLoading(false)
        return false
      }
    } catch (error) {
      console.error("Sign up error:", error)
      setIsLoading(false)
      return false
    }
  }

  const signOut = async () => {
    setIsLoading(true)

    try {
      console.log("Starting logout process")
      await logout()
      console.log("Logout completed")
      setUser(null)
      router.push(`/${locale}`)
    } catch (error) {
      console.error("Logout error:", error)

      setUser(null)
      clearAuthTokens()
      router.push(`/${locale}`)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegisterForWebinar = async (webinarId: string): Promise<boolean> => {
    if (!user) return false

    try {
      await registerForWebinar(webinarId)

      const updatedUser = getUserData()
      if (updatedUser) {
        setUser(updatedUser)
      }

      return true
    } catch (error) {
      console.error("Error registering for webinar:", error)
      return false
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        signIn,
        signUp,
        signOut,
        isLoading,
        registerForWebinar: handleRegisterForWebinar,
        refreshUserData,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
