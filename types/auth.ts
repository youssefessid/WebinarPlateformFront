export interface AuthRequest {
  email: string
  password: string
}

export interface AuthResponse {
  access_token: string
  refresh_token: string
}

export interface RegisterRequest {
  firstName: string
  lastName: string
  email: string
  password: string
  phoneNumber?: string
  country?: string
  companyName?: string
  industry?: string
  position?: string
  role?: string
  clientId?: string | null
}
