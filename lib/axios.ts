import axios from "axios"
import { clearAuthTokens, getRefreshToken, setAuthTokens } from "./auth"


const axiosInstance = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000,
  withCredentials: true,
})


axiosInstance.interceptors.request.use(
  (config) => {

    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null


    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    config.headers["Access-Control-Allow-Origin"] = "*"
    config.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, OPTIONS"
    config.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization"

    console.log("🚀 Making request:", {
      method: config.method?.toUpperCase(),
      url: `${config.baseURL}${config.url}`,
      headers: config.headers,
      data: config.data,
    })

    return config
  },
  (error) => {
    console.error("❌ Request interceptor error:", error)
    return Promise.reject(error)
  },
)

const refreshTokenCall = async (refreshToken: string) => {
  try {
    const response = await axios.post("http://localhost:8080/auth/refresh", {
      refresh_token: refreshToken,
    })
    return response
  } catch (error: any) {
    return Promise.reject(error)
  }
}

axiosInstance.interceptors.response.use(
  (response) => {
    console.log("✅ Response received:", {
      status: response.status,
      url: response.config.url,
      data: response.data,
    })
    return response
  },
  async (error) => {
    console.error("❌ Response error:", {
      message: error.message,
      code: error.code,
      response: error.response?.data,
      status: error.response?.status,
      url: error.config?.url,
      stack: error.stack,
    })

    if (!error.response) {
      console.error("🌐 Network error detected - no response received")

      if (
        error.message?.includes("CORS") ||
        error.message?.includes("Cross-Origin") ||
        error.code === "ERR_NETWORK" ||
        error.message?.includes("Network Error")
      ) {
        const corsError = new Error(
          "CORS error detected. The backend server may not be configured to accept requests from this origin.",
        )
        corsError.name = "CORSError"
        return Promise.reject(corsError)
      }

      const networkError = new Error("Unable to connect to server. Please check your connection.")
      networkError.name = "NetworkError"
      return Promise.reject(networkError)
    }

    if (error.response.status === 401) {
      const originalRequest = error.config

      if (!originalRequest._retry) {
        originalRequest._retry = true

        try {
          const refreshToken = getRefreshToken()

          if (!refreshToken) {
            clearAuthTokens()
            if (typeof window !== "undefined" && !window.location.pathname.includes("/sign-in")) {
              window.location.href = "/sign-in"
            }
            return Promise.reject(error)
          }

          const refreshResponse = await refreshTokenCall(refreshToken)

          if (refreshResponse.status === 200) {
            const { access_token, refresh_token } = refreshResponse.data
            setAuthTokens(access_token, refresh_token)
            originalRequest.headers.Authorization = `Bearer ${access_token}`
            return axios(originalRequest)
          }
        } catch (refreshError) {
          console.error("Token refresh failed:", refreshError)
          clearAuthTokens()
          if (typeof window !== "undefined" && !window.location.pathname.includes("/sign-in")) {
            window.location.href = "/sign-in"
          }
        }
      }
    }

    return Promise.reject(error)
  },
)

export default axiosInstance
