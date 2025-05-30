import type { AuthResponse } from "@/types/auth"
import { setAuthTokens, clearAuthTokens, storeUserData, getUserFromToken } from "@/lib/auth"
import axios from "axios"

export const login = async (email: string, password: string): Promise<AuthResponse> => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL || ""}/api/v1/auth/authenticate`,
      { email, password },
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    )

    console.log("Login response:", response.data)

    setAuthTokens(response.data.access_token, response.data.refresh_token)

    return response.data
  } catch (error) {
    console.error("Login error:", error)
    throw error
  }
}

export const register = async (userData: any): Promise<AuthResponse> => {
  try {
    const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL || ""}/api/v1/auth/register`, userData, {
      headers: {
        "Content-Type": "application/json",
      },
    })

    console.log("Registration response:", response.data)

    setAuthTokens(response.data.access_token, response.data.refresh_token)

    return response.data
  } catch (error) {
    console.error("Registration error:", error)
    throw error
  }
}

export const logout = async (): Promise<void> => {
  try {
    const token = localStorage.getItem("token")

    if (token) {
      console.log("Logging out with token")

      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL || ""}/api/v1/auth/logout`,
        {},
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      )

      console.log("Logout successful on server")
    } else {
      console.warn("No token found for logout")
    }
  } catch (error) {
    console.error("Logout error:", error)

  } finally {
    clearAuthTokens()
  }
}

export const requestPasswordReset = async (email: string): Promise<void> => {
  try {
    await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL || ""}/api/v1/auth/forgot-password`,
      {
        email,
        resetUrl: `${window.location.origin}/en/reset-password?token=TOKEN`,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    )
  } catch (error: any) {
    console.error("Password reset request error:", error)
    throw new Error(error.response?.data?.message || error.message || "Failed to request password reset")
  }
}

export const resetPassword = async (token: string, newPassword: string, confirmPassword: string): Promise<void> => {
  try {
    console.log("Resetting password with token:", token)
    await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL || ""}/api/v1/auth/reset-password`,
      {
        token,
        newPassword,
        confirmPassword,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    )
  } catch (error: any) {
    console.error("Password reset error:", error)
    throw new Error(error.response?.data?.message || error.message || "Failed to reset password")
  }
}

export const refreshToken = async (): Promise<AuthResponse> => {
  try {
    const refreshToken = localStorage.getItem("refreshToken")
    if (!refreshToken) {
      throw new Error("No refresh token available")
    }
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL || ""}/api/v1/auth/refresh-token`,
      {},
      {
        headers: {
          Authorization: `Bearer ${refreshToken}`,
        },
      },
    )

    return response.data
  } catch (error: any) {
    console.error("Refresh token error:", error)
    throw new Error(error.response?.data?.message || error.message || "Failed to refresh token")
  }
}

export const fetchAndStoreUserData = async () => {
  try {
    const token = localStorage.getItem("token")
    if (!token) {
      console.error("No token available for user data fetch")
      return null
    }

    const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL || ""}/api/v1/users/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    const userData = response.data
    console.log("User data fetched:", userData)

    if (!userData.registeredWebinars) {
      userData.registeredWebinars = []
    }

    storeUserData(userData)
    return userData
  } catch (error: any) {
    console.error("Error fetching user data:", error)

    const tokenUser = getUserFromToken()
    if (tokenUser) {
      storeUserData(tokenUser)
      return tokenUser
    }

    return null
  }
}

export const getCurrentUser = async () => {
  try {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      return JSON.parse(storedUser)
    }

    return await fetchAndStoreUserData()
  } catch (error) {
    console.error("Error getting current user:", error)
    return null
  }
}
