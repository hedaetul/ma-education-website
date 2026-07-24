import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Mail, Linkedin } from "lucide-react";

export default function TeamPage() {
  const leadershipTeam = [
    {
      name: "Al-Amin Hossain",
      role: "Founder & CEO",
      image: "/team/ceo-portrait.png",
      bio: "With over 15 years of experience in international education, Al-Amin founded MA Education with a vision to help Bangladeshi students access quality education worldwide. He holds an MBA from the University of Toronto.",
      linkedin: "https://linkedin.com/in/al-amin-hossain",
      email: "maeducationbd@gmail.com",
    },
    {
      name: "Fatima Rahman",
      role: "Director of Operations",
      image: "/team/operations-director.png",
      bio: "Fatima oversees all operational aspects of MA Education. Her background in business administration and 10+ years in the education sector ensures our processes run smoothly and efficiently.",
      linkedin: "https://linkedin.com/in/fatima-rahman",
      email: "maeducationbd@gmail.com",
    },
    {
      name: "Dr. Kamal Hossain",
      role: "Academic Director",
      image: "/team/academic-director.png",
      bio: "Dr. Kamal brings his extensive experience as a former university professor to guide our academic counseling. He specializes in helping students align their academic goals with the right programs.",
      linkedin: "https://linkedin.com/in/dr-kamal-hossain",
      email: "maeducationbd@gmail.com",
    },
  ];

  const counselingTeam = [
    {
      name: "Nadia Khan",
      role: "Senior Education Counselor",
      specialization: "USA & Canada",
      image: "/team/usa-canada-counselor.png",
      bio: "Nadia specializes in North American university admissions with particular expertise in engineering and computer science programs.",
    },
    {
      name: "Rafiq Islam",
      role: "Education Counselor",
      specialization: "Australia & New Zealand",
      image: "/team/australia-counselor.png",
      bio: "Rafiq has helped hundreds of students secure admissions and scholarships in Australian and New Zealand universities.",
    },
    {
      name: "Tahmina Begum",
      role: "Education Counselor",
      specialization: "UK & Europe",
      image: "/team/uk-europe-counselor.png",
      bio: "Tahmina's knowledge of UK and European education systems helps students navigate the unique requirements of these destinations.",
    },
    {
      name: "Imran Hossain",
      role: "Education Counselor",
      specialization: "Malaysia & Singapore",
      image: "/team/malaysia-counselor.png",
      bio: "Imran focuses on Southeast Asian destinations, providing affordable yet quality education options for students.",
    },
  ];

  const supportTeam = [
    {
      name: "Sabrina Ahmed",
      role: "Visa Processing Specialist",
      image: "/team/visa-specialist.png",
      bio: "Sabrina's expertise in visa documentation and interview preparation contributes to our high visa success rate.",
    },
    {
      name: "Tanvir Rahman",
      role: "Document Verification Officer",
      image: "/team/document-officer.png",
      bio: "Tanvir ensures all academic documents meet the standards required by international universities and immigration authorities.",
    },
    {
      name: "Fariha Akter",
      role: "Pre-Departure Coordinator",
      image: "/team/pre-departure-coordinator.png",
      bio: "Fariha prepares students for life abroad, from accommodation arrangements to cultural adaptation guidance.",
    },
    {
      name: "Rahim Khan",
      role: "IELTS Instructor",
      image: "/team/ielts-instructor.png",
      bio: "Rahim has helped thousands of students achieve their target IELTS scores with his effective teaching methods.",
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
        <div className="relative mb-20">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="space-y-6">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
                <span className="flex h-2 w-2 rounded-full bg-primary"></span>
                Meet Our Experts
              </div>
              <h1 className="text-4xl font-bold text-black md:text-5xl">
                Our Team
              </h1>
              <p className="text-xl text-gray-700">
                Our dedicated team of education experts is committed to guiding
                you through every step of your international education journey.
                With specialized knowledge and personal experience, we're here
                to help you achieve your academic dreams.
              </p>
            </div>
            <div className="relative h-[350px] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/team/team-meeting.png"
                alt="MA Education team meeting"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 z-10 p-6">
                <h3 className="mb-2 text-2xl font-bold text-white">
                  Dedicated to Your Success
                </h3>
                <div className="h-1 w-20 rounded-full bg-primary"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Leadership Team */}
        <div className="mb-20">
          <div className="mb-12 space-y-4 text-center">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary"></span>
              Leadership
            </div>
            <h2 className="text-3xl font-bold text-black md:text-4xl">
              Our Leadership Team
            </h2>
            <p className="mx-auto max-w-3xl text-xl text-gray-700">
              Meet the visionaries guiding MA Education's mission to transform
              students' lives through international education.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            {leadershipTeam.map((member, index) => (
              <Card
                key={index}
                className="group relative h-full overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-sm transition-all duration-300 hover:shadow-xl"
              >
                <CardContent className="p-0">
                  <div className="relative h-[250px] overflow-hidden">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 z-10 p-6">
                      <h3 className="text-xl font-bold text-white">
                        {member.name}
                      </h3>
                      <p className="text-white/90">{member.role}</p>
                    </div>
                  </div>

                  <div className="space-y-4 p-6">
                    <p className="text-gray-700">{member.bio}</p>
                    <div className="flex gap-3 pt-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="rounded-full border-gray-200 transition-colors hover:border-primary/20 hover:bg-primary/5 hover:text-primary"
                        asChild
                      >
                        <a
                          href={`mailto:${member.email}`}
                          aria-label={`Email ${member.name}`}
                        >
                          <Mail className="h-4 w-4" />
                        </a>
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="rounded-full border-gray-200 transition-colors hover:border-primary/20 hover:bg-primary/5 hover:text-primary"
                        asChild
                      >
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name}'s LinkedIn profile`}
                        >
                          <Linkedin className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Counseling Team */}
        <div className="mb-20">
          <div className="mb-12 space-y-4 text-center">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary"></span>
              Counselors
            </div>
            <h2 className="text-3xl font-bold text-black md:text-4xl">
              Education Counselors
            </h2>
            <p className="mx-auto max-w-3xl text-xl text-gray-700">
              Our specialized counselors provide expert guidance for different
              study destinations, helping you find the perfect match for your
              academic goals.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {counselingTeam.map((member, index) => (
              <Card
                key={index}
                className="group relative h-full overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-sm transition-all duration-300 hover:shadow-xl"
              >
                <CardContent className="p-0">
                  <div className="relative h-[200px] overflow-hidden">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  </div>

                  <div className="space-y-3 p-6">
                    <div>
                      <h3 className="text-lg font-bold text-black transition-colors duration-300 group-hover:text-primary">
                        {member.name}
                      </h3>
                      <p className="text-gray-600">{member.role}</p>
                      <div className="mt-1 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
                        {member.specialization}
                      </div>
                    </div>
                    <p className="text-sm text-gray-700">{member.bio}</p>

                    {/* Bottom decorative line that animates on hover */}
                    <div className="h-0.5 w-12 rounded-full bg-primary/20 transition-all duration-500 group-hover:w-20 group-hover:bg-primary/40"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Support Team */}
        <div className="mb-20">
          <div className="mb-12 space-y-4 text-center">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary"></span>
              Support Team
            </div>
            <h2 className="text-3xl font-bold text-black md:text-4xl">
              Specialized Support Staff
            </h2>
            <p className="mx-auto max-w-3xl text-xl text-gray-700">
              Our dedicated support team ensures a smooth journey from
              application to arrival at your destination.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {supportTeam.map((member, index) => (
              <Card
                key={index}
                className="group relative h-full overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-sm transition-all duration-300 hover:shadow-xl"
              >
                <CardContent className="p-0">
                  <div className="relative h-[200px] overflow-hidden">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  </div>

                  <div className="space-y-3 p-6">
                    <div>
                      <h3 className="text-lg font-bold text-black transition-colors duration-300 group-hover:text-primary">
                        {member.name}
                      </h3>
                      <p className="text-gray-600">{member.role}</p>
                    </div>
                    <p className="text-sm text-gray-700">{member.bio}</p>

                    {/* Bottom decorative line that animates on hover */}
                    <div className="h-0.5 w-12 rounded-full bg-primary/20 transition-all duration-500 group-hover:w-20 group-hover:bg-primary/40"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Join Our Team */}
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
                    Join Our Team
                  </h2>
                  <p className="text-lg text-white/90">
                    Passionate about international education? We're always
                    looking for talented individuals to join our mission of
                    helping students achieve their dreams.
                  </p>
                  <Button
                    size="lg"
                    variant="secondary"
                    className="group rounded-full bg-white text-primary shadow-lg transition-all duration-300 hover:bg-white/90 hover:text-primary/90 hover:shadow-xl"
                    asChild
                  >
                    <Link href="/careers" className="flex items-center gap-2">
                      View Open Positions
                      <ArrowRight className="h-4 w-4 -translate-x-4 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  </Button>
                </div>
                <div className="relative hidden h-[300px] overflow-hidden rounded-2xl shadow-lg md:block">
                  <Image
                    src="/team/join-our-team.png"
                    alt="Join the MA Education team"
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
