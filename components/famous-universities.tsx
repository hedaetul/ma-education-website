"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Button } from "./ui/button";

const universities = [
  {
    name: "University Of Sydney",
    location: "Sydney, Australia",
    image: "/images/universities/university-of-sydney.png",
  },
  {
    name: "University Of Toronto",
    location: "Toronto, Canada",
    image: "/images/universities/university-of-toronto.jpg",
  },
  {
    name: "City University",
    location: "Kualalampur, Malaysia",
    image: "/images/universities/city-university-malaysia.jpg",
  },
  {
    name: "City University",
    location: "Kualalampur, Malaysia",
    image: "/images/universities/city-university-malaysia.jpg",
  },
  {
    name: "City University",
    location: "Kualalampur, Malaysia",
    image: "/images/universities/city-university-malaysia.jpg",
  },
];

export default function FamousUniversities() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: false, align: "start" });

  const scrollPrev = useCallback(() => embla?.scrollPrev(), [embla]);
  const scrollNext = useCallback(() => embla?.scrollNext(), [embla]);

  return (
    <section className="container mx-auto px-4 py-16">
      {/* Header + Controls */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="mb-1 inline-flex items-center gap-2 md:text-sm text-xs uppercase tracking-widest text-gray-500">
            &#9642; Famous Universities
          </span>
          <h2 className="text-3xl font-bold leading-tight text-black  md:text-5xl">
            Most Famous Universities
            <br />
            Around the world
          </h2>
        </div>
        <div className="mt-2 flex gap-2 md:mt-0">
          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9 rounded-sm"
            onClick={scrollPrev}
          >
            <FaChevronLeft />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9 rounded-sm"
            onClick={scrollNext}
          >
            <FaChevronRight />
          </Button>
        </div>
      </div>

      {/* Carousel */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-3 sm:gap-4">
          {universities.map((uni, i) => (
            <div
              key={i}
              className="group relative h-56 min-w-full overflow-hidden rounded-xl shadow sm:h-72 md:min-w-[33.3333%]"
            >
              <Image
                src={uni.image}
                alt={uni.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 z-20 p-3 sm:p-4">
                <h3 className="text-base font-semibold text-white sm:text-lg">
                  {uni.name}
                </h3>
                <p className="text-xs text-white">{uni.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Explore More */}
      <div className="mt-6">
        <Link
          href="/canada"
          className="flex items-center gap-1 text-sm font-semibold text-red-600 hover:underline"
        >
          Explore More <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
