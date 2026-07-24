import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import {
  GraduationCap,
  Award,
  Building,
  FileCheck,
  ArrowRight,
} from "lucide-react";

export default function DestinationsPage() {
  const destinations = [
    {
      id: "usa",
      name: "USA",
      description:
        "Study in the world's leading higher education system with diverse programs and opportunities.",
      image: "/images/destinations/usa.png",
      universities: [
        "Harvard University",
        "Massachusetts Institute of Technology",
        "Stanford University",
        "University of California, Berkeley",
        "Columbia University",
      ],
      requirements: [
        "Bachelor's degree with minimum GPA of 3.0",
        "TOEFL score of 90+ or IELTS score of 6.5+",
        "GRE/GMAT scores (for graduate programs)",
        "Statement of Purpose and Letters of Recommendation",
        "Financial documentation",
      ],
    },
    {
      id: "australia",
      name: "Australia",
      description:
        "Experience world-class education in a diverse, innovative, and welcoming environment.",
      image: "/images/destinations/australia.png",
      universities: [
        "University of Melbourne",
        "Australian National University",
        "University of Sydney",
        "University of Queensland",
        "Monash University",
      ],
      requirements: [
        "Bachelor's degree with minimum 65% marks",
        "IELTS score of 6.5+ or PTE score of 58+",
        "Statement of Purpose",
        "Financial documentation",
        "Health insurance",
      ],
    },
    {
      id: "canada",
      name: "Canada",
      description:
        "Benefit from high-quality education, affordable tuition, and post-graduation work opportunities.",
      image: "/images/destinations/canada.png",
      universities: [
        "University of Toronto",
        "University of British Columbia",
        "McGill University",
        "University of Alberta",
        "McMaster University",
      ],
      requirements: [
        "Bachelor's degree with minimum 70% marks",
        "IELTS score of 6.5+ or TOEFL score of 90+",
        "Statement of Purpose and Letters of Recommendation",
        "Financial documentation",
        "Study permit application",
      ],
    },
    {
      id: "malaysia",
      name: "Malaysia",
      description:
        "Access quality education at affordable costs in a culturally diverse and welcoming country.",
      image: "/images/destinations/malaysia.png",
      universities: [
        "University of Malaya",
        "Universiti Putra Malaysia",
        "Universiti Sains Malaysia",
        "Universiti Teknologi Malaysia",
        "International Islamic University Malaysia",
      ],
      requirements: [
        "Bachelor's degree with minimum 60% marks",
        "IELTS score of 6.0+ or equivalent",
        "Statement of Purpose",
        "Financial documentation",
        "Student visa application",
      ],
    },
    {
      id: "uk",
      name: "UK",
      description:
        "Study at prestigious institutions with centuries of academic excellence and innovation.",
      image: "/images/destinations/uk.png",
      universities: [
        "University of Oxford",
        "University of Cambridge",
        "Imperial College London",
        "University College London",
        "London School of Economics",
      ],
      requirements: [
        "Bachelor's degree with minimum 65% marks",
        "IELTS score of 6.5+ or equivalent",
        "Statement of Purpose and Letters of Recommendation",
        "Financial documentation",
        "Tier 4 student visa application",
      ],
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute left-10 top-40 -z-10 h-96 w-96 rounded-full bg-blue-100/30 blur-3xl"></div>
      <div className="absolute bottom-20 right-10 -z-10 h-80 w-80 rounded-full bg-red-50/50 blur-3xl"></div>
      <div className="absolute right-1/4 top-1/3 -z-10 h-64 w-64 rounded-full bg-purple-100/30 blur-xl"></div>

      <div className="container mx-auto px-4 py-16 md:px-6">
        {/* Hero Section */}
        <div className="mb-16 space-y-6 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary"></span>
            Global Education
          </div>
          <h1 className="text-4xl font-bold text-black md:text-5xl">
            Study Abroad Destinations
          </h1>
          <p className="mx-auto max-w-3xl text-xl text-gray-700">
            Explore top study destinations around the world and find the perfect
            fit for your academic and career goals.
          </p>
        </div>

        {/* Destinations Tabs */}
        <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-lg backdrop-blur-sm">
          <CardContent className="p-6 md:p-8">
            <Tabs defaultValue="usa" className="w-full">
              <div className="mx-auto mb-10 max-w-3xl rounded-2xl bg-white/80 p-2 shadow-md backdrop-blur-sm">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
                  {destinations.map((destination) => (
                    <TabsTrigger
                      key={destination.id}
                      value={destination.id}
                      className="rounded-xl text-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/10 data-[state=active]:to-primary/5 data-[state=active]:text-primary data-[state=active]:shadow-sm"
                    >
                      {destination.name}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {destinations.map((destination) => (
                <TabsContent
                  key={destination.id}
                  value={destination.id}
                  className="focus-visible:outline-none focus-visible:ring-0"
                >
                  <div className="grid items-center gap-10 md:grid-cols-2">
                    <div className="group relative h-[300px] overflow-hidden rounded-2xl shadow-lg">
                      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/50 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40"></div>
                      <Image
                        src={destination.image || "/placeholder.svg"}
                        alt={`Study in ${destination.name} - Education opportunities for international students`}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute bottom-0 left-0 z-20 p-6">
                        <h3 className="mb-2 text-2xl font-bold text-white">
                          Study in {destination.name}
                        </h3>
                        <div className="h-1 w-20 rounded-full bg-primary"></div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <p className="text-lg text-gray-700">
                        {destination.description}
                      </p>

                      <Card className="border-0 bg-gradient-to-br from-blue-50/80 to-purple-50/80 shadow-md backdrop-blur-sm">
                        <CardContent className="p-6">
                          <h4 className="mb-4 flex items-center gap-2 text-lg font-semibold text-black">
                            <div className="rounded-full bg-white p-2 shadow-sm">
                              <GraduationCap className="h-5 w-5 text-primary" />
                            </div>
                            Key Highlights
                          </h4>
                          <ul className="space-y-3">
                            {[
                              "World-class education system",
                              "Diverse program options",
                              "Research opportunities",
                              "Post-study work options",
                              "Vibrant student life",
                            ].map((highlight, index) => (
                              <li
                                key={index}
                                className="flex items-start gap-3"
                              >
                                <span className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                                  <span className="h-2 w-2 rounded-full bg-primary"></span>
                                </span>
                                <span className="text-gray-800">
                                  {highlight}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>

                      <div className="flex flex-wrap gap-4 pt-2">
                        <Button
                          className="group rounded-full bg-gradient-to-r from-primary to-primary/90 shadow-lg transition-all duration-300 hover:from-primary/90 hover:to-primary/80"
                          asChild
                        >
                          <Link
                            href="/contact"
                            className="flex items-center gap-2"
                          >
                            Get Free Consultation
                            <ArrowRight className="h-4 w-4 -translate-x-4 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 grid gap-8 md:grid-cols-2">
                    <Card className="group overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                      <CardHeader className="flex flex-row items-center gap-4 pb-2">
                        <div className="rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 p-3 shadow-sm transition-all duration-300 group-hover:shadow-md">
                          <GraduationCap className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="transition-colors duration-300 group-hover:text-primary">
                            Top Universities
                          </CardTitle>
                          <CardDescription>
                            Leading institutions in {destination.name}
                          </CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {destination.universities.map((university, index) => (
                            <li
                              key={index}
                              className="group/item flex items-center gap-3"
                            >
                              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 transition-colors duration-300 group-hover/item:bg-primary/20">
                                <Award className="h-3.5 w-3.5 text-primary" />
                              </span>
                              <span className="text-gray-700 transition-colors duration-300 group-hover/item:text-black">
                                {university}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <Card className="group overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                      <CardHeader className="flex flex-row items-center gap-4 pb-2">
                        <div className="rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 p-3 shadow-sm transition-all duration-300 group-hover:shadow-md">
                          <FileCheck className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="transition-colors duration-300 group-hover:text-primary">
                            Requirements
                          </CardTitle>
                          <CardDescription>
                            What you need to apply
                          </CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {destination.requirements.map(
                            (requirement, index) => (
                              <li
                                key={index}
                                className="group/item flex items-center gap-3"
                              >
                                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 transition-colors duration-300 group-hover/item:bg-primary/20">
                                  <Building className="h-3.5 w-3.5 text-primary" />
                                </span>
                                <span className="text-gray-700 transition-colors duration-300 group-hover/item:text-black">
                                  {requirement}
                                </span>
                              </li>
                            ),
                          )}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="mt-20">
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
              <div className="grid items-center gap-10 md:grid-cols-2">
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-white md:text-4xl">
                    Ready to Begin Your Educational Journey?
                  </h2>
                  <p className="text-lg text-white/90">
                    Our expert counselors will guide you through the entire
                    process, from choosing the right destination to securing
                    your visa.
                  </p>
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
                <div className="relative hidden h-[300px] overflow-hidden rounded-2xl shadow-lg md:block">
                  <Image
                    src="/graduation-students-3d.png"
                    alt="International students celebrating graduation"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
