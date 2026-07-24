"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { MessageSquare, Send } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

const destinations = [
  { label: "USA", value: "USA" },
  { label: "Australia", value: "Australia" },
  { label: "Canada", value: "Canada" },
  { label: "UK", value: "UK" },
  { label: "Malaysia", value: "Malaysia" },
  { label: "Other", value: "Other" },
]

const services = [
  { label: "University Admission Support", value: "University Admission Support" },
  { label: "Visa Processing", value: "Visa Processing" },
  { label: "Career Counseling", value: "Career Counseling" },
  { label: "English Language Preparation", value: "English Language Preparation" },
  { label: "Pre-Departure Orientation", value: "Pre-Departure Orientation" },
]

const contactFormSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(6, "Please enter your phone number")
    .max(20, "Phone number is too long"),
  subject: z.string().optional(),
  destination: z.string().optional(),
  service: z.string().optional(),
  message: z
    .string()
    .min(10, "Please share a little more so we can assist you better"),
})

type ContactFormValues = z.infer<typeof contactFormSchema>

export function ContactFormCard() {
  const [serverMessage, setServerMessage] = useState<string | null>(null)
  const [serverError, setServerError] = useState<string | null>(null)

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      destination: "",
      service: "",
      message: "",
    },
  })

  const onSubmit = async (values: ContactFormValues) => {
    setServerMessage(null)
    setServerError(null)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Failed to send message. Please try again.")
      }

      setServerMessage(
        data?.message ||
          "Thank you! Your message has been sent successfully. We'll get back to you soon."
      )
      form.reset()
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again later."
      )
    }
  }

  const isSubmitting = form.formState.isSubmitting

  return (
    <Card className="relative overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-lg backdrop-blur-sm">
      <div className="absolute right-0 top-0 -z-10 h-64 w-64 -translate-y-1/2 translate-x-1/2 rounded-full bg-blue-50/50 blur-2xl"></div>
      <div className="absolute bottom-0 left-0 -z-10 h-40 w-40 -translate-x-1/2 translate-y-1/2 rounded-full bg-red-50/50 blur-xl"></div>

      <CardContent className="p-8">
        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 p-3 shadow-sm">
            <MessageSquare className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-black">Send Us a Message</h2>
        </div>

        <Form {...form}>
          <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)} noValidate>
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700">Full Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your full name"
                      className="rounded-xl border-gray-200 bg-white/50 focus:border-primary/20 focus:ring-primary/10"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700">Email Address</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="Enter your email address"
                      className="rounded-xl border-gray-200 bg-white/50 focus:border-primary/20 focus:ring-primary/10"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700">Phone Number</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your phone number"
                      className="rounded-xl border-gray-200 bg-white/50 focus:border-primary/20 focus:ring-primary/10"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="destination"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700">Preferred Study Destination</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value || undefined}
                    >
                      <SelectTrigger className="rounded-xl border-gray-200 bg-white/50 focus:border-primary/20 focus:ring-primary/10">
                        <SelectValue placeholder="Select a country" />
                      </SelectTrigger>
                      <SelectContent className="border-gray-200/50 bg-white/90 backdrop-blur-sm">
                        {destinations.map((destination) => (
                          <SelectItem key={destination.value} value={destination.value}>
                            {destination.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="service"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700">Service Interested In</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value || undefined}
                    >
                      <SelectTrigger className="rounded-xl border-gray-200 bg-white/50 focus:border-primary/20 focus:ring-primary/10">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent className="border-gray-200/50 bg-white/90 backdrop-blur-sm">
                        {services.map((service) => (
                          <SelectItem key={service.value} value={service.value}>
                            {service.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="subject"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700">Subject (Optional)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="What would you like to talk about?"
                      className="rounded-xl border-gray-200 bg-white/50 focus:border-primary/20 focus:ring-primary/10"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700">Your Message</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={5}
                      placeholder="Tell us about your study abroad plans and how we can help"
                      className="rounded-xl border-gray-200 bg-white/50 focus:border-primary/20 focus:ring-primary/10"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              disabled={isSubmitting}
              className="group w-full rounded-xl bg-gradient-to-r from-primary to-primary/90 shadow-lg transition-all duration-300 hover:from-primary/90 hover:to-primary/80 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <span className="flex items-center gap-2">
                {isSubmitting ? "Sending..." : "Submit Inquiry"}
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Button>

            {(serverMessage || serverError) && (
              <p
                className={`text-center text-sm ${
                  serverError ? "text-red-600" : "text-green-600"
                }`}
                aria-live="polite"
              >
                {serverError || serverMessage}
              </p>
            )}
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}

