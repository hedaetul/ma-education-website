import { ContactFormCard } from "@/components/contact/contact-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";

export default function ContactPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute left-10 top-40 -z-10 h-96 w-96 rounded-full bg-blue-100/30 blur-3xl"></div>
      <div className="absolute bottom-20 right-10 -z-10 h-80 w-80 rounded-full bg-red-50/50 blur-3xl"></div>
      <div className="absolute right-1/4 top-1/3 -z-10 h-64 w-64 rounded-full bg-purple-100/30 blur-xl"></div>

      <div className="container mx-auto px-4 py-16 md:px-6">
        <div className="mb-12 space-y-4 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary"></span>
            Get In Touch
          </div>
          <h1 className="text-4xl font-bold text-black md:text-5xl">
            Contact Us
          </h1>
          <p className="mx-auto max-w-3xl text-xl text-gray-700">
            Have questions about studying abroad? Get in touch with our expert
            counselors for personalized guidance.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2">
          <ContactFormCard />

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
                <span className="flex h-2 w-2 rounded-full bg-primary"></span>
                Contact Information
              </div>
              <h2 className="mb-6 text-2xl font-bold text-black">
                Get in Touch
              </h2>
              <div className="space-y-6">
                <Card className="group overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 p-3 shadow-sm transition-all duration-300 group-hover:shadow-md">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-black transition-colors duration-300 group-hover:text-primary mb-2">
                          Our Office
                        </h3>
                        <div className="space-y-2 text-gray-700">
                          <p className="text-gray-700">
                            <b>Dhaka Branch:</b> Flat 6A, House 11, Garab E
                            Newaz Avenue, Sector 13, Uttara, Dhaka – 1230
                          </p>
                          <p className="text-gray-700">
                            <b>Chittagong Branch:</b> H, N Center (7th Floor),
                            24/25 M.M. Ali Road, GEC Dampara, Chittagong
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="group overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 p-3 shadow-sm transition-all duration-300 group-hover:shadow-md">
                        <Phone className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-black transition-colors duration-300 group-hover:text-primary mb-1">
                          Phone
                        </h3>
                        <p className="text-gray-700">
                          <b>Dhaka Branch:</b> +880 1701-055784
                        </p>
                        <p className="text-gray-700">
                          <b>Chittagong Branch:</b> +880 1307-399329
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="group overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 p-3 shadow-sm transition-all duration-300 group-hover:shadow-md">
                        <Mail className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-black transition-colors duration-300 group-hover:text-primary mb-1">
                          Email
                        </h3>
                        <p className="text-gray-700">maeducationbd@gmail.com</p>
                        <p className="text-gray-700">
                          admissions@maeducationglobal.com
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="group overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 p-3 shadow-sm transition-all duration-300 group-hover:shadow-md">
                        <Clock className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-black transition-colors duration-300 group-hover:text-primary mb-1">
                          Office Hours
                        </h3>
                        <p className="text-gray-700">
                          Saturday - Thursday: 9:00 AM - 6:00 PM
                        </p>
                        <p className="text-gray-700">Friday: Closed</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div>
              <h2 className="mb-6 text-2xl font-bold text-black">
                Quick Contact
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <Button
                  variant="outline"
                  className="group flex h-auto items-center gap-2 rounded-xl border-primary/20 py-4 text-black transition-colors hover:bg-primary/5 hover:text-primary"
                  asChild
                >
                  <a href="tel:+8801701055784">
                    <Phone className="h-5 w-5" />
                    <span>Call Us Now</span>
                    <ArrowRight className="ml-1 h-4 w-0 opacity-0 transition-all duration-300 group-hover:w-4 group-hover:opacity-100" />
                  </a>
                </Button>
                <Button
                  variant="outline"
                  className="group flex h-auto items-center gap-2 rounded-xl border-primary/20 py-4 text-black transition-colors hover:bg-primary/5 hover:text-primary"
                  asChild
                >
                  <a
                    href="https://wa.me/8801701055784"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageSquare className="h-5 w-5" />
                    <span>WhatsApp Chat</span>
                    <ArrowRight className="ml-1 h-4 w-0 opacity-0 transition-all duration-300 group-hover:w-4 group-hover:opacity-100" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="mb-6 text-2xl font-bold text-black">
                Find Us on Map
              </h2>
              <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-lg backdrop-blur-sm">
                <CardContent className="p-0">
                  <div className="relative h-[350px] w-full overflow-hidden rounded-2xl">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3648.4261431337!2d90.39766797605582!3d23.876001678613246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c5c5a6f0e669%3A0xd5a3b4b5ebc876d9!2s9%20Garib-E-Newaz%20Ave%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1715456789012!5m2!1sen!2sbd"
                      width="100%"
                      height="350"
                      style={{ border: 0 }}
                      allowFullScreen={false}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="rounded-2xl"
                      title="MA Education Office Location"
                    ></iframe>
                    <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/10"></div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
