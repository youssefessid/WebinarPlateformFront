export enum Role {
  ADMIN = "ADMIN",
  Client = "Client",
  Participant = "Participant",
}

export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  role: Role
  phoneNumber?: string
  country?: string
  companyName?: string
  industry?: string
  position?: string
  clientId?: string | null
  client?: any
  registeredWebinars?: string[]
}
