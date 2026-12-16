import { z } from "zod"

const mobileError = "Enter 7 to 15 digits, including your country code, or leave this field blank."

function isValidMobile(value: string) {
  if (!value) return true
  return /^\+?[0-9 ().-]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, ""))
}

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name using at least 2 characters.").max(80, "Name cannot exceed 80 characters"),
  email: z.string().trim().email("Enter an email address such as name@example.com.").max(254),
  mobile: z.string().trim().max(32).refine(isValidMobile, mobileError).optional(),
  subject: z.string().trim().min(2, "Enter a subject using at least 2 characters.").max(120),
  message: z.string().trim().min(10, "Describe your inquiry using at least 10 characters.").max(5000, "Message cannot exceed 5000 characters"),
  website: z.string().max(200).optional().default(""),
})
