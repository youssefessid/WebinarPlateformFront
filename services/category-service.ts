import type { Category, Subcategory } from "@/types/category"
import axiosInstance from "@/lib/axios"

export const getAllCategories = async (): Promise<Category[]> => {
  try {
    const response = await axiosInstance.get("/api/categories")
    return Array.isArray(response.data) ? response.data : []
  } catch (error: any) {
    console.error("Error fetching categories:", error)
    return []
  }
}

export const getCategoryById = async (id: string): Promise<Category> => {
  try {
    const response = await axiosInstance.get(`/api/categories/${id}`)
    return response.data
  } catch (error: any) {
    console.error(`Error fetching category with ID ${id}:`, error)
    throw new Error(error.response?.data?.message || error.message || "Failed to fetch category")
  }
}

export const fetchCategoriesForHeader = async (): Promise<Category[]> => {
  try {
    const response = await axiosInstance.get("/api/categories?includeSubcategories=true")
    return Array.isArray(response.data) ? response.data : []
  } catch (error: any) {
    console.error("Error fetching categories for header:", error)
    return []
  }
}

export const fetchSubcategoriesByCategoryId = async (categoryId: number): Promise<Subcategory[]> => {
  try {
    const response = await axiosInstance.get(`/api/categories/${categoryId}/subcategories`)
    return Array.isArray(response.data) ? response.data : []
  } catch (error: any) {
    console.error(`Error fetching subcategories for category ${categoryId}:`, error)
    return []
  }
}

export const fetchAllCategories = async (): Promise<Category[]> => {
  return getAllCategories()
}

export const fetchCategoryById = async (id: number): Promise<Category | null> => {
  try {
    return await getCategoryById(id.toString())
  } catch (error) {
    return null
  }
}
