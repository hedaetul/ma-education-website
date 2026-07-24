import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle,
  GraduationCap,
  FileText,
  Briefcase,
  BookOpen,
  Plane,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function ServicesPage() {
  const services = [
    {
      id: "university-admission",
      title: "University Admission Support",
      description:
        "We help you find and apply to the best universities that match your academic profile, career goals, and budget.",
      icon: <GraduationCap className="h-12 w-12 text-primary" />,
      features: [
        "Personalized university selection based on your profile",
        "Application preparation and submission",
        "SOP and essay editing assistance",
        "Interview preparation",
        "Scholarship application guidance",
      ],
      image: "/university-campus-students.png",
    },
    {
      id: "visa-processing",
      title: "Visa Processing",
      description:
        "Our experienced visa counselors guide you through the entire visa application process to maximize your chances of approval.",
      icon: <FileText className="h-12 w-12 text-primary" />,
      features: [
        "Document preparation and verification",
        "Visa application form filling",
        "Mock visa interview sessions",
        "Financial documentation guidance",
        "Visa appeal support (if needed)",
      ],
      image: "/placeholder.svg?key=dtiey",
    },
    {
      id: "career-counseling",
      title: "Career Counseling",
      description:
        "Get expert advice on choosing the right course and career path that aligns with your strengths, interests, and job market trends.",
      icon: <Briefcase className="h-12 w-12 text-primary" />,
      features: [
        "Aptitude and interest assessment",
        "Course and specialization guidance",
        "Industry trends and job market analysis",
        "Career roadmap planning",
        "Alumni networking opportunities",
      ],
      image: "/placeholder.svg?key=wkwhs",
    },
    {
      id: "language-preparation",
      title: "English Language Preparation",
      description:
        "Improve your English language skills and prepare for tests like IELTS, TOEFL, and PTE with our specialized training programs.",
      icon: <BookOpen className="h-12 w-12 text-primary" />,
      features: [
        "IELTS preparation courses",
        "TOEFL coaching",
        "PTE Academic training",
        "Speaking and writing skills development",
        "Mock tests and performance analysis",
      ],
      image: "/language-test-prep.png",
    },
    {
      id: "pre-departure",
      title: "Pre-Departure Orientation",
      description:
        "Get comprehensive guidance on what to expect and how to prepare for your journey and life abroad.",
      icon: <Plane className="h-12 w-12 text-primary" />,
      features: [
        "Cultural adaptation guidance",
        "Accommodation assistance",
        "Banking and finance advice",
        "Health insurance information",
        "Local laws and regulations briefing",
      ],
      image: "/students-travel-prep.png",
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute left-10 top-40 -z-10 h-96 w-96 rounded-full bg-blue-100/30 blur-3xl"></div>
      <div className="absolute bottom-20 right-10 -z-10 h-80 w-80 rounded-full bg-red-50/50 blur-3xl"></div>
      <div className="absolute right-1/4 top-1/3 -z-10 h-64 w-64 rounded-full bg-purple-100/30 blur-xl"></div>

      <div className="container mx-auto px-4 py-16 md:px-6">
        <div className="mb-16 space-y-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary"></span>
            Our Offerings
          </div>
          <h1 className="text-center text-4xl font-bold text-black md:text-5xl">
            Our Services
          </h1>
          <p className="mx-auto max-w-3xl text-center text-xl text-gray-700">
            Comprehensive support at every step of your study abroad journey,
            from university selection to pre-departure orientation.
          </p>
        </div>

        <div className="grid gap-24">
          {services.map((service, index) => (
            <div key={service.id} id={service.id} className="scroll-mt-20">
              <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl">
                <CardContent className="p-0">
                  <div
                    className={`flex flex-col ${
                      index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
                    } items-stretch gap-0`}
                  >
                    <div className="relative h-[300px] flex-1 md:h-auto">
                      <div className="absolute inset-0 z-10 bg-gradient-to-br from-primary/5 to-primary/0"></div>
                      <Image
                        src={service.image || "/placeholder.svg"}
                        alt={service.title}
                        fill
                        className="object-cover"
                      />
                      {/* Decorative corner accent */}
                      <div
                        className={`absolute ${index % 2 === 1 ? "left-0" : "right-0"} top-0 z-10 h-40 w-40 rounded-bl-3xl bg-gradient-to-br from-primary/10 to-transparent`}
                      ></div>
                    </div>

                    <div className="flex-1 space-y-6 p-8 md:p-12">
                      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 p-4 shadow-sm">
                        {service.icon}
                      </div>

                      <h2 className="text-3xl font-bold text-black">
                        {service.title}
                      </h2>
                      <p className="text-lg text-gray-700">
                        {service.description}
                      </p>

                      <div className="mt-6 space-y-4">
                        <h3 className="text-xl font-semibold text-black">
                          Key Features
                        </h3>
                        <div className="space-y-3">
                          {service.features.map((feature, idx) => (
                            <div
                              key={idx}
                              className="group flex items-start gap-3"
                            >
                              <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 transition-colors duration-300 group-hover:bg-primary/20">
                                <CheckCircle className="h-4 w-4 text-primary" />
                              </span>
                              <p className="text-gray-700">{feature}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Button
                        size="lg"
                        className="group mt-8 rounded-full bg-gradient-to-r from-primary to-primary/90 shadow-lg transition-all duration-300 hover:from-primary/90 hover:to-primary/80"
                        asChild
                      >
                        <Link
                          href="/contact"
                          className="flex items-center gap-2"
                        >
                          Inquire About This Service
                          <ArrowRight className="h-4 w-4 -translate-x-4 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        <div className="mt-24">
          <Card className="relative overflow-hidden rounded-3xl border-0 shadow-2xl">
            {/* Enhanced gradient background */}
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-red-600/90 via-primary to-red-500/80"></div>

            {/* Light shining effects */}
            <div className="absolute left-1/2 top-0 h-[500px] w-40 -translate-x-1/2 -translate-y-1/2 rotate-45 animate-pulse bg-white/30 blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 h-60 w-60 animate-pulse rounded-full bg-white/20 blur-3xl"></div>
            <div className="absolute right-0 top-1/4 h-40 w-40 rounded-full bg-white/20 blur-xl"></div>

            {/* Shining light beam effect */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent"></div>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent"></div>

            <CardContent className="relative z-10 p-8 backdrop-blur-sm md:p-12">
              <div className="mx-auto max-w-3xl space-y-6 text-center">
                <h2 className="text-3xl font-bold text-white md:text-4xl">
                  Ready to Begin Your Educational Journey?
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
  );
}
