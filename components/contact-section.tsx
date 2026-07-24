import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="container mx-auto py-4">
      <div className="mb-10 text-center">
        <span className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gray-500 md:text-sm">
          &#9642; Get in Touch
        </span>
        <h2 className="text-3xl font-bold text-black sm:text-3xl md:text-4xl">
          Contact Us Today
        </h2>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Contact Info */}
        <div className="space-y-8 lg:col-span-1">
          <div className="flex items-start gap-4">
            <div className="rounded-full bg-blue-50 p-3">
              <MapPin className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold">Visit Us</h3>
              <p className="mt-1 text-gray-600">
                123 Education Street, Dhaka 1000, Bangladesh
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="rounded-full bg-blue-50 p-3">
              <Mail className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold">Email Us</h3>
              <p className="mt-1 text-gray-600">info@maeducation.com</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="rounded-full bg-blue-50 p-3">
              <Phone className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold">Call Us</h3>
              <p className="mt-1 text-gray-600">+880 1234-567890</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-2">
          <form className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium"
                >
                  Full Name
                </label>
                <Input
                  type="text"
                  id="name"
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                >
                  Email Address
                </label>
                <Input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-medium">
                Phone Number
              </label>
              <Input
                type="tel"
                id="phone"
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium"
              >
                Your Message
              </label>
              <Textarea
                id="message"
                placeholder="How can we help you?"
                rows={4}
                required
              />
            </div>

            <Button type="submit" className="w-full">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
