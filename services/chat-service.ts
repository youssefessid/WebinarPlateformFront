import axiosInstance from "@/lib/axios"

export interface ChatMessage {
  id: string
  message: string
  isUser: boolean
  timestamp: Date
}

export interface SendMessageRequest {
  message: string
}

export interface SendMessageResponse {
  response: string
  success: boolean
}

export const sendChatMessage = async (message: string): Promise<string> => {
  try {
    const response = await axiosInstance.post("/api/chat/send", {
      message: message.trim(),
    })

    if (response.data) {
      return typeof response.data === "string" ? response.data : JSON.stringify(response.data)
    }

    return "Message sent successfully"
  } catch (error: any) {
    console.error("Error sending chat message:", error)

    if (error.response?.status === 401) {
      throw new Error("You must be logged in to use the chatbot")
    }

    if (error.response?.data) {
      throw new Error(error.response.data)
    }

    throw new Error("Failed to send message. Please try again.")
  }
}
