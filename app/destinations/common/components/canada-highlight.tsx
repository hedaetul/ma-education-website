import Image from "next/image";
import { FaQuoteLeft } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function CanadaHighlight() {
  return (
    <section className="w-full bg-[#F7F7F7] px-2 py-8 sm:p-8">
      <div className="container mx-auto flex min-h-[20rem] w-full flex-col items-stretch gap-4 rounded-xl bg-white p-4 shadow-sm sm:min-h-[31.25rem] sm:flex-row sm:gap-8 sm:p-8">
        {/* Left: Image with overlay */}
        <div className="relative h-48 w-full flex-shrink-0 overflow-hidden rounded-lg sm:h-auto sm:w-72">
          <Image
            src="/images/canada-hero-banner.jpg"
            alt="Canada"
            fill
            className="object-cover"
            priority
          />
          <span className="absolute bottom-2 left-2 select-none text-2xl font-bold text-white drop-shadow-lg sm:bottom-4 sm:left-4 sm:text-4xl">
            Canada
          </span>
        </div>
        {/* Right: Content */}
        <div className="flex flex-1 flex-col justify-between px-2 py-4 sm:px-8 sm:py-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#222]">
              <FaQuoteLeft />
              <span className="text-sm font-medium sm:text-base">Highlights</span>
            </div>
            <h3 className="text-xl font-semibold text-[#222] sm:text-2xl">Why Choose Canada?</h3>
            <p className="text-sm text-[#444] sm:text-base">
              Canada is renowned for its high-quality education system, multicultural
              environment, and strong career opportunities post-graduation. With
              globally recognized degrees and excellent living standards, it’s a top
              destination for international students.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#444] sm:text-base">
              <li>World-class universities and research opportunities</li>
              <li>Affordable tuition compared to other popular destinations</li>
              <li>Safe, welcoming, and culturally diverse communities</li>
              <li>Pathways to permanent residency</li>
            </ul>
          </div>

          {/* Controls placeholder to match style */}
          <div className="mt-4 flex items-center gap-3 sm:mt-6">
            <button className="inline-flex h-9 w-9 items-center justify-center rounded-full border bg-white shadow-sm transition hover:bg-gray-50">
              <FiChevronLeft />
            </button>
            <button className="inline-flex h-9 w-9 items-center justify-center rounded-full border bg-white shadow-sm transition hover:bg-gray-50">
              <FiChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}


