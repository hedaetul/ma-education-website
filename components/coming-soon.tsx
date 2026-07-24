"use client";

import { Button } from "@/components/ui/button";
import { Clock, Mail } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface ComingSoonProps {
  country: string;
}

export default function ComingSoon({ country }: ComingSoonProps) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Handle email submission
    console.log("Notify email:", email);
    setEmail("");
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 py-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-10" />

      {/* Content */}
      <div className="container relative mx-auto flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
        <div className="mb-8 flex items-center gap-3">
          <Clock className="h-12 w-12 text-[#ED1B24]" />
          <h1 className="text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Coming Soon
          </h1>
        </div>

        <h2 className="mb-4 text-2xl font-semibold text-white md:text-3xl">
          Study in {country}
        </h2>

        <p className="mb-8 max-w-2xl text-gray-300">
          We're working hard to bring you comprehensive information about studying
          in {country}. Stay tuned for details about universities, courses,
          scholarships, and more!
        </p>

        {/* Notification Form */}
        <div className="mb-12 w-full max-w-md">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <h3 className="text-lg font-medium text-white">
              Get Notified When We Launch
            </h3>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="h-12 w-full rounded-lg border border-gray-600 bg-gray-800 pl-12 pr-4 text-white placeholder:text-gray-400 focus:border-[#ED1B24] focus:outline-none focus:ring-1 focus:ring-[#ED1B24]"
                  required
                />
              </div>
              <Button
                type="submit"
                className="h-12 rounded-lg bg-[#ED1B24] px-6 font-semibold text-white transition hover:bg-red-700"
              >
                Notify Me
              </Button>
            </div>
          </form>
        </div>

        {/* Back to Home */}
        <Link
          href="/"
          className="text-sm font-medium text-gray-400 transition hover:text-white"
        >
          ← Back to Homepage
        </Link>

        {/* Contact Info */}
        <div className="mt-12 text-center">
          <p className="text-gray-400">Have questions? Contact us at</p>
          <Link
            href="/contact"
            className="text-[#ED1B24] hover:text-red-400"
          >
            maeducationbd@gmail.com
          </Link>
        </div>
      </div>
    </div>
  );
}
