import Image from "next/image";
import { FaQuoteLeft } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface DestinationHighlightProps {
  countryName: string;
  image: string;
  title: string;
  description: string;
  bullets?: string[];
}

export default function DestinationHighlight({
  countryName,
  image,
  title,
  description,
  bullets,
}: DestinationHighlightProps) {
  return (
    <section className="w-full bg-[#F7F7F7] px-2 py-8 sm:p-8">
      <div className="container mx-auto flex min-h-[20rem] w-full flex-col items-stretch gap-4 rounded-xl bg-white p-4 shadow-sm sm:min-h-[31.25rem] sm:flex-row sm:gap-8 sm:p-8">
        {/* Left: Image with overlay */}
        <div className="relative h-48 w-full flex-shrink-0 overflow-hidden rounded-lg sm:h-auto sm:w-72">
          <Image
            src={image}
            alt={countryName}
            fill
            className="object-cover"
            priority
          />
          <span className="absolute bottom-2 left-2 select-none text-2xl font-bold text-white drop-shadow-lg sm:bottom-4 sm:left-4 sm:text-4xl">
            {countryName}
          </span>
        </div>
        {/* Right: Content */}
        <div className="flex flex-1 flex-col justify-between px-2 py-4 sm:px-8 sm:py-8">
          <div className="space-y-3">
            <FaQuoteLeft className="text-3xl text-pink-400 sm:text-4xl" />
            <h2 className="max-w-xl text-lg font-semibold sm:text-2xl md:text-[2.5rem]">
              {title}
            </h2>
            <p className="max-w-3xl text-sm text-gray-600 sm:text-base md:text-xl">
              {description}
            </p>
            {bullets && bullets.length > 0 && (
              <ul className="list-disc space-y-2 pl-5 text-sm text-gray-600 sm:text-base">
                {bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </div>
          {/* Navigation Arrows */}
          <div className="mt-4 flex gap-2">
            <button
              className="flex h-8 w-8 items-center justify-center rounded-md border transition hover:bg-gray-100"
              type="button"
              aria-label="Previous highlight"
            >
              <FiChevronLeft />
            </button>
            <button
              className="flex h-8 w-8 items-center justify-center rounded-md border transition hover:bg-gray-100"
              type="button"
              aria-label="Next highlight"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}


