"use client";

import { Button } from "@/components/ui/button";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface University {
  name: string;
  location: string;
  image: string;
}

interface DestinationUniversitiesProps {
  heading: string;
  subheading?: string;
  ctaLabel?: string;
  ctaHref?: string;
  universities: University[];
}

export default function DestinationUniversities({
  heading,
  subheading = "Most Famous Universities",
  ctaLabel = "Explore More",
  ctaHref = "#",
  universities,
}: DestinationUniversitiesProps) {
  const [emblaRef, embla] = useEmblaCarousel({ loop: false, align: "start" });

  const scrollPrev = useCallback(() => embla?.scrollPrev(), [embla]);
  const scrollNext = useCallback(() => embla?.scrollNext(), [embla]);

  return (
    <section className="container mx-auto px-2 py-10 sm:px-4 sm:py-16">
      {/* Header + Controls */}
      <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="mb-1 inline-flex items-center gap-2 text-sm uppercase tracking-widest text-gray-500">
            &#9642; Famous Universities
          </span>
          <h2 className="text-lg font-bold leading-tight text-black sm:text-2xl md:text-3xl lg:text-4xl">
            {subheading}
            <br className="hidden sm:block" />
            {heading}
          </h2>
        </div>
        {universities.length > 0 && (
          <div className="flex gap-2 self-start sm:self-auto">
            <Button
              variant="outline"
              size="icon"
              className="h-9 w-9 rounded-sm"
              onClick={scrollPrev}
              aria-label="Previous university"
            >
              <FaChevronLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-9 w-9 rounded-sm"
              onClick={scrollNext}
              aria-label="Next university"
            >
              <FaChevronRight />
            </Button>
          </div>
        )}
      </div>

      {/* Carousel */}
      <div className="overflow-x-auto" ref={emblaRef}>
        <div className="flex gap-3 sm:gap-4">
          {universities.map((uni) => (
            <div
              key={`${uni.name}-${uni.location}`}
              className="group relative h-48 min-w-[85vw] max-w-xs overflow-hidden rounded-xl shadow sm:h-72 md:min-w-[33.3333%] md:max-w-none"
            >
              <Image
                src={uni.image}
                alt={uni.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 z-20 p-2 sm:p-4">
                <h3 className="text-sm font-semibold text-white sm:text-lg">
                  {uni.name}
                </h3>
                <p className="text-xs text-white">{uni.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Explore More */}
      <div className="mt-4 sm:mt-6">
        <Link
          href={ctaHref}
          className="flex items-center gap-1 text-sm font-semibold text-red-600 hover:underline"
        >
          {ctaLabel} <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}


