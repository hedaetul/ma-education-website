"use server"

import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendFormData(prevState: any, formData: FormData) {
  const name = formData.get("your-name") as string
  const email = formData.get("your-email") as string
  const phone = formData.get("your-phone") as string
  const message = formData.get("your-message") as string

  // Validation
  const invalid_fields_obj: Record<string, string> = {}

  if (!name || name.trim().length < 2) {
    invalid_fields_obj["your-name"] = "Please enter your full name"
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    invalid_fields_obj["your-email"] = "Please enter a valid email address"
  }

  if (!phone || phone.trim().length < 10) {
    invalid_fields_obj["your-phone"] = "Please enter a valid phone number"
  }

  if (!message || message.trim().length < 10) {
    invalid_fields_obj["your-message"] = "Please enter a message (at least 10 characters)"
  }

  if (Object.keys(invalid_fields_obj).length > 0) {
    return {
      status: "validation_failed",
      message: "Please check the form fields and try again.",
      invalid_fields_obj,
      payload: formData,
    }
  }

  try {
    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: "MA Education <onboarding@resend.dev>",
      to: ["hadiulislamofficial@gmail.com"],
      subject: "New Free Session Booking Request",
      html: `
        <h2>New Free Session Booking Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    })

    if (error) {
      console.error("[v0] Resend error:", error)
      return {
        status: "mail_failed",
        message: "Failed to send message. Please try again later.",
        payload: formData,
      }
    }

    console.log("[v0] Email sent successfully:", data)

    return {
      status: "mail_sent",
      message: "Thank you! Your message has been sent successfully. We'll get back to you soon.",
    }
  } catch (error) {
    console.error("[v0] Error sending email:", error)
    return {
      status: "mail_failed",
      message: "Failed to send message. Please try again later.",
      payload: formData,
    }
  }
}
