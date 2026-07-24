import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  GraduationCap,
  FileText,
  Briefcase,
  BookOpen,
  Plane,
} from "lucide-react";

export default function FeaturedServices() {
  const services = [
    {
      title: "University Admission",
      description:
        "Get into top universities worldwide with our expert application support.",
      icon: <GraduationCap className="h-10 w-10 text-primary" />,
      href: "/services#university-admission",
    },
    {
      title: "Visa Processing",
      description:
        "Navigate complex visa requirements with our experienced counselors.",
      icon: <FileText className="h-10 w-10 text-primary" />,
      href: "/services#visa-processing",
    },
    {
      title: "Career Counseling",
      description:
        "Make informed decisions about your academic and career path.",
      icon: <Briefcase className="h-10 w-10 text-primary" />,
      href: "/services#career-counseling",
    },
    {
      title: "Language Preparation",
      description:
        "Improve your English skills and prepare for IELTS, TOEFL, and PTE.",
      icon: <BookOpen className="h-10 w-10 text-primary" />,
      href: "/services#language-preparation",
    },
    {
      title: "Pre-Departure Guidance",
      description:
        "Comprehensive orientation for a smooth transition to life abroad.",
      icon: <Plane className="h-10 w-10 text-primary" />,
      href: "/services#pre-departure",
    },
  ];

  return (
    <div className="relative overflow-hidden py-16">
      {/* Background decorative elements */}
      <div className="absolute left-10 top-40 -z-10 h-64 w-64 rounded-full bg-blue-100/30 blur-3xl"></div>
      <div className="absolute bottom-20 right-10 -z-10 h-80 w-80 rounded-full bg-purple-100/30 blur-3xl"></div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="mb-16 space-y-4 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary"></span>
            What We Offer
          </div>
          <h2 className="text-3xl font-bold text-black md:text-4xl">
            Our Services
          </h2>
          <p className="mx-auto max-w-2xl text-xl text-gray-700">
            Comprehensive support at every step of your study abroad journey
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Card
              key={index}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white/80 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-xl"
            >
              <CardHeader className="pb-2">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 p-4">
                  {service.icon}
                </div>
                <CardTitle className="text-xl text-black">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-gray-700">{service.description}</p>
              </CardContent>
              <CardFooter>
                <Button
                  variant="outline"
                  className="w-full rounded-xl border-primary/20 text-black transition-colors hover:bg-primary/5 hover:text-primary"
                  asChild
                >
                  <Link href={service.href}>Learn More</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Button
            size="lg"
            className="rounded-full bg-gradient-to-r from-primary to-primary/90 shadow-lg transition-all duration-300 hover:from-primary/90 hover:to-primary/80"
            asChild
          >
            <Link href="/services" className="px-8">
              View All Services
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
