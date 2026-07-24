import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute left-10 top-40 -z-10 h-96 w-96 rounded-full bg-blue-100/30 blur-3xl"></div>
      <div className="absolute bottom-20 right-10 -z-10 h-80 w-80 rounded-full bg-red-50/50 blur-3xl"></div>
      <div className="absolute right-1/4 top-1/3 -z-10 h-64 w-64 rounded-full bg-purple-100/30 blur-xl"></div>

      <div className="container mx-auto px-4 py-16 md:px-6">
        <div className="flex flex-col gap-16">
          {/* About Hero Section */}
          <div className="relative">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary"></span>
              About Our Company
            </div>

            <div className="flex flex-col items-center gap-12 md:flex-row">
              <div className="flex-1 space-y-6">
                <h1 className="text-4xl font-bold text-black md:text-5xl">
                  About <span className="text-primary">MA Education</span>
                </h1>
                <p className="text-xl text-gray-700">
                  Your trusted partner in international education since 2010,
                  helping Bangladeshi students achieve their dreams of studying
                  abroad.
                </p>
                <Button
                  size="lg"
                  className="group mt-4 rounded-full bg-gradient-to-r from-primary to-primary/90 shadow-lg transition-all duration-300 hover:from-primary/90 hover:to-primary/80"
                  asChild
                >
                  <Link href="/contact" className="flex items-center gap-2">
                    Contact Us
                    <ArrowRight className="h-4 w-4 -translate-x-4 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                  </Link>
                </Button>
              </div>
              <div className="group relative h-[400px] w-full flex-1 overflow-hidden rounded-2xl shadow-lg">
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/30 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40"></div>
                <Image
                  src="/education-consultants-meeting.png"
                  alt="MA Education Team"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Our Story */}
          <div className="space-y-8">
            <div className="mb-8 space-y-4 text-center">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
                <span className="flex h-2 w-2 rounded-full bg-primary"></span>
                Our Journey
              </div>
              <h2 className="text-3xl font-bold text-black md:text-4xl">
                Our Story
              </h2>
            </div>

            <div className="grid gap-10 md:grid-cols-2">
              <div className="group relative overflow-hidden rounded-2xl bg-white/80 p-8 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <div className="absolute right-0 top-0 -z-10 h-40 w-40 -translate-y-1/2 translate-x-1/2 rounded-full bg-blue-50/50 blur-2xl transition-colors duration-500 group-hover:bg-blue-100/50"></div>
                <h3 className="mb-4 flex items-center gap-2 text-2xl font-semibold text-primary">
                  How We Started
                  <div className="h-1 w-12 rounded-full bg-primary/20 transition-all duration-500 group-hover:w-20 group-hover:bg-primary/40"></div>
                </h3>
                <p className="text-gray-700">
                  MA Education was founded in 2010 by a group of education
                  enthusiasts who recognized the challenges Bangladeshi students
                  face when pursuing international education. What began as a
                  small advisory service has grown into a comprehensive
                  education consultancy trusted by thousands of students.
                </p>
              </div>
              <div className="group relative overflow-hidden rounded-2xl bg-white/80 p-8 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <div className="absolute left-0 top-0 -z-10 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-50/50 blur-2xl transition-colors duration-500 group-hover:bg-red-100/50"></div>
                <h3 className="mb-4 flex items-center gap-2 text-2xl font-semibold text-primary">
                  Where We Are Today
                  <div className="h-1 w-12 rounded-full bg-primary/20 transition-all duration-500 group-hover:w-20 group-hover:bg-primary/40"></div>
                </h3>
                <p className="text-gray-700">
                  Today, MA Education stands as one of Bangladesh's premier
                  education consultancies, with a track record of successfully
                  placing students in top universities across the USA,
                  Australia, Malaysia, Canada, and beyond. Our team of
                  experienced counselors continues to guide students toward
                  their academic and career goals.
                </p>
              </div>
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="grid gap-12 md:grid-cols-2">
            <Card className="group relative overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl">
              <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary/5 to-primary/0"></div>
              <div className="absolute right-0 top-0 -z-10 h-40 w-40 -translate-y-1/2 translate-x-1/2 rounded-full bg-blue-50/50 blur-2xl"></div>

              <CardContent className="relative z-10 p-8">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 p-4 shadow-sm">
                  <div className="text-2xl font-bold text-primary">V</div>
                </div>
                <h3 className="mb-4 text-2xl font-bold text-black">
                  Our Vision
                </h3>
                <p className="text-gray-700">
                  To be the leading education consultancy in Bangladesh,
                  empowering students to access world-class education and build
                  successful global careers.
                </p>
                <div className="mt-6 h-1 w-12 rounded-full bg-primary/20 transition-all duration-500 group-hover:w-20 group-hover:bg-primary/40"></div>
              </CardContent>
            </Card>

            <Card className="group relative overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl">
              <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary/5 to-primary/0"></div>
              <div className="absolute left-0 top-0 -z-10 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-50/50 blur-2xl"></div>

              <CardContent className="relative z-10 p-8">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 p-4 shadow-sm">
                  <div className="text-2xl font-bold text-primary">M</div>
                </div>
                <h3 className="mb-4 text-2xl font-bold text-black">
                  Our Mission
                </h3>
                <p className="text-gray-700">
                  To provide personalized, ethical guidance that helps students
                  make informed decisions about their international education
                  journey, ensuring they find the right academic and cultural
                  fit for their aspirations.
                </p>
                <div className="mt-6 h-1 w-12 rounded-full bg-primary/20 transition-all duration-500 group-hover:w-20 group-hover:bg-primary/40"></div>
              </CardContent>
            </Card>
          </div>

          {/* Why Choose Us */}
          <div className="space-y-8">
            <div className="mb-8 space-y-4 text-center">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
                <span className="flex h-2 w-2 rounded-full bg-primary"></span>
                Our Advantages
              </div>
              <h2 className="text-3xl font-bold text-black md:text-4xl">
                Why Choose MA Education
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Expert Guidance",
                  description:
                    "Our counselors have specialized knowledge of international education systems and visa requirements.",
                },
                {
                  title: "Personalized Approach",
                  description:
                    "We tailor our services to each student's academic background, career goals, and financial situation.",
                },
                {
                  title: "University Partnerships",
                  description:
                    "Direct relationships with over 200 universities worldwide, giving our students priority consideration.",
                },
                {
                  title: "Comprehensive Support",
                  description:
                    "From university selection to visa approval and pre-departure orientation, we're with you every step.",
                },
                {
                  title: "Success Rate",
                  description:
                    "95% visa success rate and thousands of students successfully placed in top universities.",
                },
                {
                  title: "Post-Placement Support",
                  description:
                    "Our relationship doesn't end with admission; we provide ongoing support throughout your studies.",
                },
              ].map((item, index) => (
                <Card
                  key={index}
                  className="group h-full overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-xl"
                >
                  <CardContent className="space-y-4 p-6">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 flex-shrink-0 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 p-2 shadow-sm transition-all duration-300 group-hover:shadow-md">
                        <CheckCircle className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-black transition-colors duration-300 group-hover:text-primary">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-gray-700">{item.description}</p>
                      </div>
                    </div>
                    <div className="h-0.5 w-12 rounded-full bg-primary/20 transition-all duration-500 group-hover:w-20 group-hover:bg-primary/40"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-8">
            <Card className="relative overflow-hidden rounded-3xl border-0 shadow-xl">
              <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary/90 via-primary to-primary/80"></div>

              {/* Decorative shapes */}
              <div className="absolute right-0 top-0 h-64 w-64 -translate-y-1/2 translate-x-1/2 rounded-full bg-white/10 blur-2xl"></div>
              <div className="absolute bottom-0 left-0 h-40 w-40 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/10 blur-xl"></div>

              <CardContent className="relative z-10 p-8 md:p-12">
                <div className="mx-auto max-w-2xl space-y-6 text-center">
                  <h2 className="text-3xl font-bold text-white md:text-4xl">
                    Ready to Start Your Educational Journey?
                  </h2>
                  <p className="text-lg text-white/90">
                    Contact our team today for a free consultation and take the
                    first step toward your international education.
                  </p>
                  <div className="flex flex-col justify-center gap-4 pt-4 sm:flex-row">
                    <Button
                      size="lg"
                      variant="secondary"
                      className="group rounded-full bg-white text-primary shadow-lg transition-all duration-300 hover:bg-white/90 hover:text-primary/90 hover:shadow-xl"
                      asChild
                    >
                      <Link href="/contact" className="flex items-center gap-2">
                        Get Free Consultation
                        <ArrowRight className="h-4 w-4 -translate-x-4 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
