import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";

export default function TermsOfServicePage() {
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
              Terms of Service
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
                    Welcome to MA Education. These Terms of Service ("Terms")
                    govern your use of our website and services. By accessing or
                    using our website or services, you agree to be bound by
                    these Terms. If you do not agree to these Terms, please do
                    not use our website or services.
                  </p>
                </CardContent>
              </Card>
            </section>

            <section>
              <h2 className="relative mb-6 inline-block text-2xl font-semibold text-black">
                Services Description
                <span className="absolute -bottom-1 left-0 h-1 w-12 rounded-full bg-primary/20"></span>
              </h2>
              <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <p className="text-gray-700">
                    MA Education provides educational consultancy services to
                    students seeking to study abroad. Our services include but
                    are not limited to:
                  </p>
                  <ul className="mt-6 list-none space-y-3 text-gray-700">
                    {[
                      "University admission support",
                      "Visa processing assistance",
                      "Career counseling",
                      "English language preparation",
                      "Pre-departure orientation",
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
                      The specific services provided to you will be outlined in
                      a separate service agreement or consultation form.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </section>

            <section>
              <h2 className="relative mb-6 inline-block text-2xl font-semibold text-black">
                User Responsibilities
                <span className="absolute -bottom-1 left-0 h-1 w-12 rounded-full bg-primary/20"></span>
              </h2>
              <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <CardContent className="space-y-8 p-8">
                  <div>
                    <h3 className="mb-4 text-xl font-medium text-black">
                      Accurate Information
                    </h3>
                    <p className="text-gray-700">
                      You agree to provide accurate, current, and complete
                      information when using our services. This includes all
                      information provided in application forms, during
                      consultations, and in any other communications with us.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-4 text-xl font-medium text-black">
                      Compliance with Laws
                    </h3>
                    <p className="text-gray-700">
                      You agree to comply with all applicable laws, regulations,
                      and rules when using our services, including immigration
                      laws and the policies of educational institutions.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-4 text-xl font-medium text-black">
                      Prohibited Activities
                    </h3>
                    <p className="text-gray-700">
                      You agree not to engage in any of the following
                      activities:
                    </p>
                    <ul className="mt-4 list-none space-y-3 text-gray-700">
                      {[
                        "Providing false or misleading information",
                        "Using our services for any illegal purpose",
                        "Attempting to gain unauthorized access to our systems or data",
                        "Interfering with the proper functioning of our website or services",
                        "Harassing, threatening, or abusing our staff or other users",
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
                </CardContent>
              </Card>
            </section>

            <section>
              <h2 className="relative mb-6 inline-block text-2xl font-semibold text-black">
                Fees and Payment
                <span className="absolute -bottom-1 left-0 h-1 w-12 rounded-full bg-primary/20"></span>
              </h2>
              <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <p className="text-gray-700">
                    Our fees for services will be clearly communicated to you
                    before you engage our services. Payment terms, including the
                    amount, method, and schedule, will be specified in your
                    service agreement.
                  </p>
                  <div className="mt-6 rounded-xl bg-gradient-to-br from-blue-50/50 to-purple-50/50 p-4 shadow-sm">
                    <p className="text-gray-700">
                      All fees are non-refundable unless otherwise specified in
                      writing. In certain circumstances, partial refunds may be
                      provided at our discretion.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </section>

            <section>
              <h2 className="relative mb-6 inline-block text-2xl font-semibold text-black">
                Intellectual Property
                <span className="absolute -bottom-1 left-0 h-1 w-12 rounded-full bg-primary/20"></span>
              </h2>
              <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <p className="text-gray-700">
                    All content on our website, including text, graphics, logos,
                    images, and software, is the property of MA Education or our
                    licensors and is protected by copyright and other
                    intellectual property laws.
                  </p>
                  <p className="mt-4 text-gray-700">
                    You may not reproduce, distribute, modify, create derivative
                    works of, publicly display, publicly perform, republish,
                    download, store, or transmit any of the material on our
                    website without our prior written consent.
                  </p>
                </CardContent>
              </Card>
            </section>

            <section>
              <h2 className="relative mb-6 inline-block text-2xl font-semibold text-black">
                Disclaimer of Warranties
                <span className="absolute -bottom-1 left-0 h-1 w-12 rounded-full bg-primary/20"></span>
              </h2>
              <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <p className="text-gray-700">
                    Our services are provided on an "as is" and "as available"
                    basis, without any warranties of any kind, either express or
                    implied. We do not guarantee that:
                  </p>
                  <ul className="mt-6 list-none space-y-3 text-gray-700">
                    {[
                      "You will be admitted to your preferred educational institution",
                      "Your visa application will be approved",
                      "You will receive any specific scholarship or financial aid",
                      "Our website will be uninterrupted, timely, secure, or error-free",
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
                      While we strive to provide accurate information and
                      quality services, the final decisions regarding
                      admissions, visas, and scholarships are made by third
                      parties beyond our control.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </section>

            <section>
              <h2 className="relative mb-6 inline-block text-2xl font-semibold text-black">
                Limitation of Liability
                <span className="absolute -bottom-1 left-0 h-1 w-12 rounded-full bg-primary/20"></span>
              </h2>
              <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <p className="text-gray-700">
                    To the maximum extent permitted by law, MA Education and its
                    officers, directors, employees, and agents shall not be
                    liable for any indirect, incidental, special, consequential,
                    or punitive damages, including but not limited to loss of
                    profits, data, or use, arising out of or in connection with
                    your use of our website or services.
                  </p>
                  <p className="mt-4 text-gray-700">
                    Our total liability for all claims related to our services
                    shall not exceed the amount you paid to us for the specific
                    service giving rise to the claim.
                  </p>
                </CardContent>
              </Card>
            </section>

            <section>
              <h2 className="relative mb-6 inline-block text-2xl font-semibold text-black">
                Termination
                <span className="absolute -bottom-1 left-0 h-1 w-12 rounded-full bg-primary/20"></span>
              </h2>
              <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <p className="text-gray-700">
                    We may terminate or suspend your access to our services
                    immediately, without prior notice or liability, for any
                    reason, including if you breach these Terms.
                  </p>
                  <p className="mt-4 text-gray-700">
                    You may terminate your service agreement with us according
                    to the terms specified in that agreement. Termination does
                    not relieve you of any payment obligations incurred prior to
                    termination.
                  </p>
                </CardContent>
              </Card>
            </section>

            <section>
              <h2 className="relative mb-6 inline-block text-2xl font-semibold text-black">
                Governing Law
                <span className="absolute -bottom-1 left-0 h-1 w-12 rounded-full bg-primary/20"></span>
              </h2>
              <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <p className="text-gray-700">
                    These Terms shall be governed by and construed in accordance
                    with the laws of Bangladesh, without regard to its conflict
                    of law provisions.
                  </p>
                  <p className="mt-4 text-gray-700">
                    Any dispute arising from or relating to these Terms or our
                    services shall be resolved exclusively in the courts of
                    Dhaka, Bangladesh.
                  </p>
                </CardContent>
              </Card>
            </section>

            <section>
              <h2 className="relative mb-6 inline-block text-2xl font-semibold text-black">
                Changes to These Terms
                <span className="absolute -bottom-1 left-0 h-1 w-12 rounded-full bg-primary/20"></span>
              </h2>
              <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <p className="text-gray-700">
                    We reserve the right to modify or replace these Terms at any
                    time. The most current version will be posted on our website
                    with the "Last Updated" date. Your continued use of our
                    website or services after any changes indicates your
                    acceptance of the modified Terms.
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
                    If you have any questions about these Terms, please contact
                    us at:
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
