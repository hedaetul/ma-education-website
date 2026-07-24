import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
import { FaFacebook, FaInstagram } from "react-icons/fa"
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-gray-50 to-white">
      {/* Decorative top border */}
      <div className="h-1 bg-gradient-to-r from-primary via-red-500 to-primary"></div>

      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative h-10 w-10 overflow-hidden rounded-md">
                <Image
                  src="/images/main-logo.jpeg"
                  alt="MA Education Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900">MA Education</h3>
            </div>
            <p className="text-sm text-gray-600">
              Your trusted partner for studying abroad. We guide students to
              achieve their dreams of international education.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-gray-900">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 transition-colors hover:text-primary"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-gray-600 transition-colors hover:text-primary"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/destinations"
                  className="text-gray-600 transition-colors hover:text-primary"
                >
                  Study Destinations
                </Link>
              </li>
              <li>
                <Link
                  href="/success-stories"
                  className="text-gray-600 transition-colors hover:text-primary"
                >
                  Success Stories
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-600 transition-colors hover:text-primary"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-gray-900">
              Our Services
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/services#university-admission"
                  className="text-gray-600 transition-colors hover:text-primary"
                >
                  University Admission
                </Link>
              </li>
              <li>
                <Link
                  href="/services#visa-processing"
                  className="text-gray-600 transition-colors hover:text-primary"
                >
                  Visa Processing
                </Link>
              </li>
              <li>
                <Link
                  href="/services#career-counseling"
                  className="text-gray-600 transition-colors hover:text-primary"
                >
                  Career Counseling
                </Link>
              </li>
              <li>
                <Link
                  href="/services#language-preparation"
                  className="text-gray-600 transition-colors hover:text-primary"
                >
                  Language Preparation
                </Link>
              </li>
              <li>
                <Link
                  href="/services#pre-departure"
                  className="text-gray-600 transition-colors hover:text-primary"
                >
                  Pre-Departure Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-gray-900">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <span className="text-gray-600">
                  <b>Dhaka Branch:</b> Flat 6A, House 11, Garab E Newaz Avenue,
                  Sector 13, Uttara, Dhaka – 1230
                </span>
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <Phone className="h-4 w-4 flex-shrink-0 text-primary" />
                <b>Call:</b>
                <a
                  href="tel:+8801701055784"
                  className="transition-colors hover:text-primary"
                >
                  +880 1701-055784
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <span className="text-gray-600">
                  <b>Chittagong Branch:</b> H, N Center (7th Floor), 24/25 M.M.
                  Ali Road, GEC Dampara, Chittagong
                </span>
              </li>

              <li className="flex items-center gap-2 text-gray-600">
                <Phone className="h-4 w-4 flex-shrink-0 text-primary" />
                <b>Call:</b>
                <a
                  href="tel:+8801307399329"
                  className="transition-colors hover:text-primary"
                >
                  +880 1307-399329
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0 text-primary" />
                <a
                  href="mailto:maeducationbd@gmail.com"
                  className="text-gray-600 transition-colors hover:text-primary"
                >
                  maeducationbd@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-gray-200 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="text-center text-sm text-gray-600 md:text-left">
              <p>© 2025 MA Education. All rights reserved.</p>
              <p className="mt-1">
                Designed and developed by{" "}
                <a
                  href="https://www.barqen.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary transition-colors hover:text-primary/80"
                >
                  Barqen
                </a>
              </p>
            </div>

            {/* Social Media Icons */}
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/ma23education"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 hover:bg-primary hover:text-white"
                aria-label="Facebook"
              >
                <FaFacebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/maeducation"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 hover:bg-primary hover:text-white"
                aria-label="Instagram"
              >
                <FaInstagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Legal Links */}
          <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm text-gray-600 md:justify-start">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-primary"
            >
              Privacy Policy
            </Link>
            <span>•</span>
            <Link
              href="/terms-of-service"
              className="transition-colors hover:text-primary"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
