import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";

export default function PrivacyPolicyPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute left-10 top-40 -z-10 h-96 w-96 rounded-full bg-blue-100/30 blur-3xl"></div>
      <div className="absolute bottom-20 right-10 -z-10 h-80 w-80 rounded-full bg-red-50/50 blur-3xl"></div>
      <div className="absolute right-1/4 top-1/3 -z-10 h-64 w-64 rounded-full bg-purple-100/30 blur-xl"></div>

      <div className="container mx-auto px-4 py-16 md:px-6">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12">
            <Button
              variant="ghost"
              size="sm"
              className="group mb-6 rounded-full text-black transition-colors hover:bg-primary/5 hover:text-primary"
              asChild
            >
              <Link href="/" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                Back to Home
              </Link>
            </Button>

            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary"></span>
              Legal Information
            </div>

            <h1 className="mb-4 text-4xl font-bold text-black md:text-5xl">
              Privacy Policy
            </h1>
            <p className="text-gray-700">Last Updated: May 11, 2023</p>
            <Separator className="my-8 bg-gray-200" />
          </div>

          <div className="space-y-12">
            <section>
              <h2 className="relative mb-6 inline-block text-2xl font-semibold text-black">
                Introduction
                <span className="absolute -bottom-1 left-0 h-1 w-12 rounded-full bg-primary/20"></span>
              </h2>
              <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <p className="text-gray-700">
                    MA Education ("we," "our," or "us") is committed to
                    protecting your privacy. This Privacy Policy explains how we
                    collect, use, disclose, and safeguard your information when
                    you visit our website or use our services.
                  </p>
                  <p className="mt-4 text-gray-700">
                    We value your trust and strive to be transparent about our
                    data practices. Please read this policy carefully to
                    understand our practices regarding your personal
                    information.
                  </p>
                </CardContent>
              </Card>
            </section>

            <section>
              <h2 className="relative mb-6 inline-block text-2xl font-semibold text-black">
                Information We Collect
                <span className="absolute -bottom-1 left-0 h-1 w-12 rounded-full bg-primary/20"></span>
              </h2>
              <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <CardContent className="space-y-8 p-8">
                  <div>
                    <h3 className="mb-4 text-xl font-medium text-black">
                      Personal Information
                    </h3>
                    <p className="text-gray-700">
                      We may collect personal information that you voluntarily
                      provide to us when you:
                    </p>
                    <ul className="mt-4 list-none space-y-3 text-gray-700">
                      {[
                        "Fill out forms on our website",
                        "Register for consultations or services",
                        "Subscribe to our newsletter",
                        "Contact us via email, phone, or other communication channels",
                      ].map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                            <span className="h-2 w-2 rounded-full bg-primary"></span>
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-gray-700">
                      This information may include your name, email address,
                      phone number, educational background, and other details
                      relevant to our services.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-4 text-xl font-medium text-black">
                      Automatically Collected Information
                    </h3>
                    <p className="text-gray-700">
                      When you visit our website, we may automatically collect
                      certain information about your device, including:
                    </p>
                    <ul className="mt-4 list-none space-y-3 text-gray-700">
                      {[
                        "IP address",
                        "Browser type and version",
                        "Operating system",
                        "Pages visited and time spent on those pages",
                        "Referring website addresses",
                      ].map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                            <span className="h-2 w-2 rounded-full bg-primary"></span>
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="mb-4 text-xl font-medium text-black">
                      Cookies and Similar Technologies
                    </h3>
                    <p className="text-gray-700">
                      We use cookies and similar tracking technologies to track
                      activity on our website and hold certain information.
                      Cookies are files with small amounts of data that may
                      include an anonymous unique identifier.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </section>

            <section>
              <h2 className="relative mb-6 inline-block text-2xl font-semibold text-black">
                How We Use Your Information
                <span className="absolute -bottom-1 left-0 h-1 w-12 rounded-full bg-primary/20"></span>
              </h2>
              <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <p className="text-gray-700">
                    We may use the information we collect for various purposes,
                    including:
                  </p>
                  <ul className="mt-6 list-none space-y-3 text-gray-700">
                    {[
                      "Providing and maintaining our services",
                      "Processing your applications and requests",
                      "Communicating with you about our services, updates, and promotions",
                      "Improving our website and services",
                      "Analyzing usage patterns and trends",
                      "Protecting against unauthorized access and legal liability",
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <span className="h-2 w-2 rounded-full bg-primary"></span>
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </section>

            <section>
              <h2 className="relative mb-6 inline-block text-2xl font-semibold text-black">
                Information Sharing and Disclosure
                <span className="absolute -bottom-1 left-0 h-1 w-12 rounded-full bg-primary/20"></span>
              </h2>
              <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <p className="text-gray-700">
                    We may share your information in the following situations:
                  </p>
                  <ul className="mt-6 list-none space-y-4 text-gray-700">
                    {[
                      {
                        title: "With Educational Institutions:",
                        desc: "To process your applications and facilitate admissions.",
                      },
                      {
                        title: "With Service Providers:",
                        desc: "We may share your information with third-party vendors who provide services on our behalf.",
                      },
                      {
                        title: "For Legal Compliance:",
                        desc: "We may disclose your information if required by law or in response to valid legal requests.",
                      },
                      {
                        title: "Business Transfers:",
                        desc: "In connection with a merger, acquisition, or sale of assets, your information may be transferred as a business asset.",
                      },
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <span className="h-2 w-2 rounded-full bg-primary"></span>
                        </span>
                        <div>
                          <span className="font-medium text-black">
                            {item.title}
                          </span>{" "}
                          {item.desc}
                        </div>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 rounded-xl border border-blue-100/50 bg-blue-50/50 p-4 text-gray-700 shadow-sm">
                    We do not sell, rent, or trade your personal information to
                    third parties for marketing purposes without your explicit
                    consent.
                  </p>
                </CardContent>
              </Card>
            </section>

            <section>
              <h2 className="relative mb-6 inline-block text-2xl font-semibold text-black">
                Data Security
                <span className="absolute -bottom-1 left-0 h-1 w-12 rounded-full bg-primary/20"></span>
              </h2>
              <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <p className="text-gray-700">
                    We implement appropriate security measures to protect your
                    personal information from unauthorized access, alteration,
                    disclosure, or destruction. However, no method of
                    transmission over the Internet or electronic storage is 100%
                    secure, and we cannot guarantee absolute security.
                  </p>
                </CardContent>
              </Card>
            </section>

            <section>
              <h2 className="relative mb-6 inline-block text-2xl font-semibold text-black">
                Your Rights and Choices
                <span className="absolute -bottom-1 left-0 h-1 w-12 rounded-full bg-primary/20"></span>
              </h2>
              <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <p className="text-gray-700">
                    Depending on your location, you may have certain rights
                    regarding your personal information, including:
                  </p>
                  <ul className="mt-6 list-none space-y-3 text-gray-700">
                    {[
                      "Accessing, correcting, or deleting your personal information",
                      "Withdrawing consent for processing your information",
                      "Requesting restriction of processing",
                      "Data portability",
                      "Opting out of marketing communications",
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <span className="h-2 w-2 rounded-full bg-primary"></span>
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 rounded-xl bg-gradient-to-br from-blue-50/50 to-purple-50/50 p-4 shadow-sm">
                    <p className="text-gray-700">
                      To exercise these rights, please contact us using the
                      information provided in the "Contact Us" section.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </section>

            <section>
              <h2 className="relative mb-6 inline-block text-2xl font-semibold text-black">
                Changes to This Privacy Policy
                <span className="absolute -bottom-1 left-0 h-1 w-12 rounded-full bg-primary/20"></span>
              </h2>
              <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <p className="text-gray-700">
                    We may update our Privacy Policy from time to time. We will
                    notify you of any changes by posting the new Privacy Policy
                    on this page and updating the "Last Updated" date. You are
                    advised to review this Privacy Policy periodically for any
                    changes.
                  </p>
                </CardContent>
              </Card>
            </section>

            <section>
              <h2 className="relative mb-6 inline-block text-2xl font-semibold text-black">
                Contact Us
                <span className="absolute -bottom-1 left-0 h-1 w-12 rounded-full bg-primary/20"></span>
              </h2>
              <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <p className="text-gray-700">
                    If you have any questions or concerns about this Privacy
                    Policy or our data practices, please contact us at:
                  </p>
                  <div className="mt-6 rounded-xl bg-gradient-to-br from-blue-50/50 to-purple-50/50 p-6 shadow-sm">
                    <div>
                      <h3 className="mb-4 text-xl font-bold text-black transition-colors duration-300 group-hover:text-primary">
                        Ma Education
                      </h3>
                      <div className="space-y-4 text-gray-700">
                        <div className="space-y-1">
                          <div className="mb-2 font-semibold underline">
                            Dhaka Branch:
                          </div>
                          <div>
                            <b>Office:</b> Flat 6A, House 11, Garab E Newaz
                            Avenue, Sector 13, Uttara, Dhaka – 1230
                          </div>
                          <p className="text-gray-700">
                            <b>Phone:</b> +880 1701-055784
                          </p>
                        </div>
                        <div className="space-y-1">
                          <div className="mb-2 font-semibold underline">
                            Chittagong Branch:
                          </div>
                          <div>
                            <b>Office:</b> H, N Center (7th Floor), 24/25 M.M.
                            Ali Road, GEC Dampara, Chittagong
                          </div>
                          <p className="text-gray-700">
                            <b>Phone:</b> +880 1307-399329
                          </p>
                        </div>
                        <div className="space-y-1">
                          <div className="mb-2 font-semibold underline">
                            Email:
                          </div>
                          <p>maeducationbd@gmail.com</p>
                          <p>admissions@maeducationglobal.com</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
