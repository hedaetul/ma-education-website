"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Button } from "./ui/button";

const destinations = [
  {
    name: "Australia",
    image: "/images/destinations/australia-2.jpg",
    description:
      "Australia is home to 7 of the top 100 universities and boasts over 40 accredited institutions, making it a prime destination for quality education.",
    link: "",
  },
  {
    name: "Canada",
    image: "/images/destinations/canada-2.jpg",
    description:
      "Canada offers a top-tier education, renowned globally for its excellent academic system and prestigious institutions.",
    link: "/canada",
  },
  {
    name: "UK",
    image: "/images/destinations/uk-2.jpg",
    description:
      "The UK provides a diverse range of courses for international students at some of the world's highest-ranked universities.",
    link: "#",
  },
  {
    name: "UK",
    image: "/images/destinations/uk-2.jpg",
    description:
      "The UK provides a diverse range of courses for international students at some of the world's highest-ranked universities.",
    link: "#",
  },
];

export default function DestinationHighlights() {
  const [emblaRef, embla] = useEmblaCarousel({ align: "start", loop: false });

  const scrollPrev = useCallback(() => embla?.scrollPrev(), [embla]);
  const scrollNext = useCallback(() => embla?.scrollNext(), [embla]);

  return (
    <section className="container mx-auto p-4">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="mb-2 block text-xs md:text-sm uppercase tracking-widest text-gray-500">
            &#9642; Pick a Destination
          </span>
          <h2 className="text-3xl font-bold text-black md:text-4xl">
            Popular Study Destinations
          </h2>
        </div>
        <div className="flex gap-2">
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
        <div className="flex gap-6">
          {destinations.map((dest, i) => (
            <div
              key={dest.name + i}
              className="w-full flex-shrink-0 sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)]"
            >
              <div className="mb-0 overflow-hidden rounded-2xl">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  width={400}
                  height={220}
                  className="h-44 w-full object-cover sm:h-56 md:h-56"
                />
              </div>
              <div className="flex min-h-[11rem] flex-col rounded-2xl bg-[#F7F7F7] p-5 shadow-sm sm:p-6">
                <div>
                  <h3 className="mb-2 text-lg font-bold text-black sm:text-xl">
                    {dest.name}
                  </h3>
                  <p className="text-sm text-gray-600">{dest.description}</p>
                </div>
                <div className="mt-auto">
                  <Link
                    href={dest.link}
                    className="flex items-center gap-2 text-sm font-semibold text-gray-800 hover:underline"
                  >
                    &#9642; View More
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
