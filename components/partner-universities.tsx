import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

export default function PartnerUniversities() {
  const universities = [
    {
      name: "Michigan State University",
      logo: "/placeholder.svg?height=80&width=200",
      country: "USA",
    },
    {
      name: "University of Central Florida",
      logo: "/placeholder.svg?height=80&width=200",
      country: "USA",
    },
    {
      name: "Universiti Teknologi Malaysia",
      logo: "/placeholder.svg?height=80&width=200",
      country: "Malaysia",
    },
    {
      name: "Universiti Putra Malaysia",
      logo: "/placeholder.svg?height=80&width=200",
      country: "Malaysia",
    },
    {
      name: "Deakin University",
      logo: "/placeholder.svg?height=80&width=200",
      country: "Australia",
    },
    {
      name: "University of South Australia",
      logo: "/placeholder.svg?height=80&width=200",
      country: "Australia",
    },
    {
      name: "York University",
      logo: "/placeholder.svg?height=80&width=200",
      country: "Canada",
    },
    {
      name: "University of Manitoba",
      logo: "/placeholder.svg?height=80&width=200",
      country: "Canada",
    },
  ];

  return (
    <div className="relative overflow-hidden py-16">
      {/* Background decorative elements */}
      <div className="absolute left-40 top-20 -z-10 h-72 w-72 rounded-full bg-blue-100/30 blur-3xl"></div>
      <div className="absolute bottom-10 right-20 -z-10 h-80 w-80 rounded-full bg-pink-100/30 blur-3xl"></div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="mb-16 space-y-4 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary"></span>
            Global Connections
          </div>
          <h2 className="text-3xl font-bold text-black md:text-4xl">
            Our Partner Universities
          </h2>
          <p className="mx-auto max-w-2xl text-xl text-gray-700">
            We collaborate with leading institutions worldwide to provide the
            best opportunities for our students
          </p>
        </div>

        <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-lg backdrop-blur-sm">
          <CardContent className="p-8">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4">
              {universities.map((university, index) => (
                <div
                  key={index}
                  className="group flex flex-col items-center justify-center p-4 transition-all duration-300 hover:scale-105 hover:transform"
                >
                  <div className="relative mb-4 h-16 w-full rounded-xl bg-white/80 p-3 shadow-sm transition-all duration-300 group-hover:shadow-md">
                    <Image
                      src={university.logo || "/placeholder.svg"}
                      alt={university.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="text-center text-sm font-medium text-black transition-colors duration-300 group-hover:text-primary">
                    {university.name}
                  </span>
                  <span className="mt-1 text-center text-xs text-gray-500">
                    {university.country}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="mt-10 text-center">
          <p className="italic text-gray-700">
            And many more institutions across the globe. Contact us to learn
            about our full list of partner universities.
          </p>
        </div>
      </div>
    </div>
  );
}
