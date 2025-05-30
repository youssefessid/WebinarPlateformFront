// Password validation rules
export const PASSWORD_MIN_LENGTH = 8
export const PASSWORD_REQUIRES_UPPERCASE = true
export const PASSWORD_REQUIRES_LOWERCASE = true
export const PASSWORD_REQUIRES_NUMBER = true
export const PASSWORD_REQUIRES_SPECIAL = true

export interface PasswordValidationResult {
  isValid: boolean
  errors: string[]
}

export function validatePassword(password: string): PasswordValidationResult {
  const errors: string[] = []

  if (password.length < PASSWORD_MIN_LENGTH) {
    errors.push(`Password must be at least ${PASSWORD_MIN_LENGTH} characters long`)
  }

  if (PASSWORD_REQUIRES_UPPERCASE && !/[A-Z]/.test(password)) {
    errors.push("Password must contain at least one uppercase letter")
  }

  if (PASSWORD_REQUIRES_LOWERCASE && !/[a-z]/.test(password)) {
    errors.push("Password must contain at least one lowercase letter")
  }

  if (PASSWORD_REQUIRES_NUMBER && !/[0-9]/.test(password)) {
    errors.push("Password must contain at least one number")
  }

  if (PASSWORD_REQUIRES_SPECIAL && !/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) {
    errors.push("Password must contain at least one special character")
  }

  return {
    isValid: errors.length === 0,
    errors,
  }
}

export function getPasswordStrength(password: string): "weak" | "medium" | "strong" {
  if (!password) return "weak"

  let score = 0

  if (password.length >= PASSWORD_MIN_LENGTH) score += 1
  if (password.length >= 12) score += 1

  if (/[A-Z]/.test(password)) score += 1
  if (/[a-z]/.test(password)) score += 1
  if (/[0-9]/.test(password)) score += 1
  if (/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) score += 1

  if (score <= 2) return "weak"
  if (score <= 4) return "medium"
  return "strong"
}
