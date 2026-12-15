export const mobileError = "Enter 7 to 15 digits, including your country code, or leave this field blank."

export function isValidMobile(value: string) {
  if (!value) return true
  return /^\+?[0-9 ().-]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, ""))
}
