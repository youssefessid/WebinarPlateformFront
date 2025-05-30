import { jwtDecode } from "jwt-decode"
import type { User } from "@/types/user"

export const setAuthTokens = (accessToken: string, refreshToken: string) => {
  localStorage.setItem("token", accessToken)
  localStorage.setItem("refreshToken", refreshToken)
}

export const clearAuthTokens = () => {
  localStorage.removeItem("token")
  localStorage.removeItem("refreshToken")
  localStorage.removeItem("user")
}

export const getAccessToken = () => {
  return localStorage.getItem("token")
}

export const getRefreshToken = () => {
  return localStorage.getItem("refreshToken")
}

export const isAuthenticated = () => {
  const token = getAccessToken()
  if (!token) return false

  try {
    const decoded: any = jwtDecode(token)
    const currentTime = Date.now() / 1000

    return decoded.exp > currentTime
  } catch (error) {
    return false
  }
}

export const getUserFromToken = () => {
  const token = getAccessToken()
  if (!token) return null

  try {
    const decoded: any = jwtDecode(token)
    return {
      id: decoded.sub,
      email: decoded.email,
      firstName: decoded.firstName,
      lastName: decoded.lastName,
      role: decoded.role || "Participant",
      registeredWebinars: [],
    }
  } catch (error) {
    console.error("Error decoding token:", error)
    return null
  }
}

export const storeUserData = (userData: any) => {
  localStorage.setItem("user", JSON.stringify(userData))
}

export const getUserData = (): User | null => {
  try {
    const userData = localStorage.getItem("user")
    if (!userData) return null
    return JSON.parse(userData)
  } catch (error) {
    console.error("Error parsing user data:", error)
    return null
  }
}
