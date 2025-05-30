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
    console.log("Updating user ID:", id, "with data:", userData)

    const currentUser = JSON.parse(localStorage.getItem("user") || "{}")

    const completeUserData = {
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

    console.log("Sending complete user data:", completeUserData)

    const response = await axiosInstance.put(`/api/v1/users/${id}`, completeUserData)
    const updatedUser = response.data

    if (currentUser.id === id) {
      localStorage.setItem("user", JSON.stringify({ ...currentUser, ...updatedUser }))
    }

    return updatedUser
  } catch (error: any) {
    console.error("Error updating user:", error)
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

    const currentUser = JSON.parse(localStorage.getItem("user") || "{}")
    if (!currentUser.registeredWebinars) {
      currentUser.registeredWebinars = []
    }

    if (!currentUser.registeredWebinars.includes(webinarId)) {
      currentUser.registeredWebinars.push(webinarId)
      localStorage.setItem("user", JSON.stringify(currentUser))

    }
  } catch (error: any) {
    console.error("Error registering for webinar:", error)
    throw new Error(error.response?.data?.message || error.message || "Failed to register for webinar")
  }
}
