import axiosInstance from "@/lib/axios"


export interface Form {
  id: string
  title: string
  description: string
  formType: "PRE_REGISTRATION" | "POST_WEBINAR_FEEDBACK"
  questions: Question[]
  webinarIds: string[]
  createdAt: string
}


export interface Question {
  id: string
  text: string
  questionType: "TEXT" | "MULTIPLE_CHOICE" | "CHECKBOX"
  isRequired: boolean
  options?: string[]
  description?: string
  formId: string
  position?: number
}


export const getWebinarForms = async (webinarId: string): Promise<Form[]> => {
  try {
    const response = await axiosInstance.get(`/api/forms/webinars/${webinarId}/forms`)
    return response.data
  } catch (error) {
    console.error(`Error fetching forms for webinar ${webinarId}:`, error)
    throw new Error("Failed to fetch webinar forms")
  }
}


export const getFormById = async (formId: string): Promise<Form> => {
  try {
    const response = await axiosInstance.get(`/api/forms/${formId}`)
    return response.data
  } catch (error) {
    console.error(`Error fetching form with ID ${formId}:`, error)
    throw new Error("Failed to fetch form details")
  }
}


export const getFormQuestions = async (formId: string): Promise<Question[]> => {
  try {
    const response = await axiosInstance.get(`/api/forms/${formId}/questions`)
    return response.data
  } catch (error) {
    console.error(`Error fetching questions for form ${formId}:`, error)
    throw new Error("Failed to fetch form questions")
  }
}
