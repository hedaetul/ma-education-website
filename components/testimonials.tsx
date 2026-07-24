"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState } from "react"

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: "Fahim Ahmed",
      university: "University of Toronto",
      country: "Canada",
      image: "/young-male-student.png",
      rating: 5,
      testimonial:
        "MA Education made my dream of studying in Canada come true. Their counselors guided me through every step of the application and visa process.",
    },
    {
      id: 2,
      name: "Nusrat Jahan",
      university: "Monash University",
      country: "Australia",
      image: "/young-female-student-portrait.png",
      rating: 5,
      testimonial:
        "The career counseling at MA Education helped me identify my strengths and secure admission at Monash University with a scholarship.",
    },
    {
      id: 3,
      name: "Tanvir Rahman",
      university: "University of Michigan",
      country: "USA",
      image: "/male-graduate-student.png",
      rating: 5,
      testimonial:
        "MA Education's team understood my research interests and helped me connect with professors. Their support was crucial to my PhD admission success.",
    },
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-white py-20">
      {/* Background decorative elements */}
      <div className="absolute left-0 top-0 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 -z-10 h-80 w-80 rounded-full bg-blue-100/30 blur-3xl"></div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary"></span>
            Success Stories
          </div>
          <h2 className="mb-4 text-3xl font-bold text-black md:text-4xl">What Our Students Say</h2>
          <p className="mx-auto max-w-2xl text-gray-600">
            Hear from students who have successfully achieved their dreams of studying abroad with our guidance
          </p>
        </div>

        <div className="relative mx-auto max-w-4xl">
          <Card className="overflow-hidden border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-xl backdrop-blur-sm">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col items-center text-center">
                <Avatar className="mb-6 h-24 w-24 border-4 border-white shadow-lg">
                  <AvatarImage
                    src={testimonials[currentIndex].image || "/placeholder.svg"}
                    alt={testimonials[currentIndex].name}
                  />
                  <AvatarFallback className="bg-primary/10 text-2xl text-primary">
                    {testimonials[currentIndex].name.charAt(0)}
                  </AvatarFallback>
                </Avatar>

                <div className="mb-4 flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < testimonials[currentIndex].rating ? "fill-yellow-500 text-yellow-500" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>

                <blockquote className="mb-6 text-lg italic text-gray-700">
                  "{testimonials[currentIndex].testimonial}"
                </blockquote>

                <h4 className="text-xl font-bold text-black">{testimonials[currentIndex].name}</h4>
                <p className="text-sm text-gray-600">
                  {testimonials[currentIndex].university} • {testimonials[currentIndex].country}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              className="rounded-full border-primary/20 hover:bg-primary/5 bg-transparent"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 w-2 rounded-full transition-all ${
                    index === currentIndex ? "w-8 bg-primary" : "bg-gray-300"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              className="rounded-full border-primary/20 hover:bg-primary/5 bg-transparent"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Button
            asChild
            variant="outline"
            className="rounded-full border-primary/20 text-primary transition-colors hover:bg-primary/5 bg-transparent"
          >
            <Link href="/success-stories">View All Success Stories</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
