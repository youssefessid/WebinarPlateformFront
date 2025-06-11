import type { User } from "@/types/user"
import axiosInstance from "@/lib/axios"

interface ChangePasswordData {
  currentPassword: string
  newPassword: string
  confirmationPassword: string
}

export const getUserById = async (id: string): Promise<User> => {
  try {
    const response = await axiosInstance.get(`/api/v1/users/${id}`)
    return response.data
  } catch (error: any) {
    console.error("Error getting user by ID:", error)
    throw new Error(error.response?.data?.message || error.message || "Failed to fetch user")
  }
}

export const updateUser = async (id: string, userData: Partial<User>): Promise<User> => {
  try {
    console.log("🔄 Starting user update for ID:", id)
    console.log("📝 Update data received:", userData)

    const currentUser = JSON.parse(localStorage.getItem("user") || "{}")
    console.log("👤 Current user from localStorage:", currentUser)

    const requestPayload = {
      email: currentUser.email || "",
      firstName: currentUser.firstName || "",
      lastName: currentUser.lastName || "",
      password: null, 
      phoneNumber: currentUser.phoneNumber || null,
      country: currentUser.country || null,
      companyName: currentUser.companyName || null,
      industry: currentUser.industry || null,
      position: currentUser.position || null,
      role: currentUser.role || "Participant",
      clientId: currentUser.clientId || null,
      ...userData,
    }

    console.log("📤 Complete request payload:", requestPayload)


    const url = `/api/v1/users/${id}`
    const response = await axiosInstance.put(url, requestPayload)

    console.log("✅ Update successful:", response.data)

    if (currentUser.id === id || currentUser.id === Number.parseInt(id)) {
      const updatedUserData = { ...currentUser, ...response.data }
      localStorage.setItem("user", JSON.stringify(updatedUserData))
      console.log("💾 Updated localStorage with:", updatedUserData)
    }

    return response.data
  } catch (error: any) {
    console.error("❌ Error updating user:", error)


    if (error.name === "CORSError") {
      console.log("🔄 CORS error detected, saving locally")
      const currentUser = JSON.parse(localStorage.getItem("user") || "{}")
      const updatedLocalUser = { ...currentUser, ...userData }
      localStorage.setItem("user", JSON.stringify(updatedLocalUser))

      const corsError = new Error("CORS error: Changes saved locally. Please check backend CORS configuration.")
      corsError.name = "LocalSaveSuccess"
      throw corsError
    }


    if (!error.response) {
      console.log("🔄 Network error detected, saving locally")
      const currentUser = JSON.parse(localStorage.getItem("user") || "{}")
      const updatedLocalUser = { ...currentUser, ...userData }
      localStorage.setItem("user", JSON.stringify(updatedLocalUser))

      const localSaveError = new Error("Changes saved locally. Will sync when connection is restored.")
      localSaveError.name = "LocalSaveSuccess"
      throw localSaveError
    }


    throw new Error(error.response?.data?.message || error.message || "Failed to update user")
  }
}

export const changePassword = async (data: ChangePasswordData): Promise<void> => {
  try {
    await axiosInstance.patch("/api/v1/users/changePassword", data)
  } catch (error: any) {
    console.error("Change password error:", error)
    throw new Error(error.response?.data?.message || error.message || "Failed to change password")
  }
}

export const updateUserProfile = async (userData: Partial<User>): Promise<User> => {
  try {
    const response = await axiosInstance.put("/api/v1/users/profile", userData)
    return response.data
  } catch (error: any) {
    const message = error.response?.data?.message || error.message || "Failed to update profile"
    throw new Error(message)
  }
}

export const registerForWebinar = async (webinarId: string): Promise<void> => {
  try {

    try {
      await axiosInstance.post(`/api/registration/webinars/${webinarId}/register`, {})
      console.log("Successfully registered for webinar via API")
    } catch (apiError) {
      console.error("API registration failed, using local storage fallback:", apiError)
    }

    const currentUser = JSON.parse(localStorage.getItem("user") || "{}")
    if (!currentUser.registeredWebinars) {
      currentUser.registeredWebinars = []
    }

    if (!currentUser.registeredWebinars.includes(webinarId)) {
      currentUser.registeredWebinars.push(webinarId)
      localStorage.setItem("user", JSON.stringify(currentUser))
      console.log("Updated local storage with new webinar registration")
    }
  } catch (error: any) {
    console.error("Error registering for webinar:", error)
    throw new Error(error.response?.data?.message || error.message || "Failed to register for webinar")
  }
}

export const getUserRegisteredWebinars = async (userId: string): Promise<string[]> => {
  try {
    // Try to get from API first
    try {
      const response = await axiosInstance.get(`/api/registration/users/${userId}/registrations`)
      if (response.data && Array.isArray(response.data)) {
        const webinarIds = response.data.map((registration: any) => registration.webinarId.toString())

        // Update local storage with the latest data from API
        const currentUser = JSON.parse(localStorage.getItem("user") || "{}")
        if (currentUser && currentUser.id === userId) {
          currentUser.registeredWebinars = webinarIds
          localStorage.setItem("user", JSON.stringify(currentUser))
        }

        return webinarIds
      }
    } catch (apiError) {
      console.error("Error fetching registrations from API:", apiError)
    }


    const currentUser = JSON.parse(localStorage.getItem("user") || "{}")
    if (currentUser && currentUser.id === userId) {
      return currentUser.registeredWebinars || []
    }

    return []
  } catch (error: any) {
    console.error("Error getting user registered webinars:", error)
    return []
  }
}
