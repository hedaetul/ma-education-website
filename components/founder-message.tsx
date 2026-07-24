/// <reference types="react" />
"use client";

import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { useRef, useState } from "react";

interface MessageType {
  key: string;
  name: string;
  title: string;
  image?: string;
  message: JSX.Element;
}

const messages: MessageType[] = [
  {
    key: "founder1",
    name: "Md Muktadir Mohsin",
    title: "Chairman & Founder",
    image: "/images/chairman.png",
    message: (
      <>
        <b>Dear Future International Student,</b>
        <br />
        <br />
        As a Bar-at-Law graduate from the University of London, I've walked the
        very path you are about to take. Studying abroad was one of the most
        empowering decisions of my life — it broadened my perspective, built
        lifelong connections, and shaped my future.
        <br />
        <br />
        At MA Education Global, we are more than consultants — we are mentors
        who have lived the journey. If you are ready to take your education
        further, we are here to guide you every step of the way.
        <br />
        <br />
        Your future is global. Let's begin.
        <br />
        <br />
        <b>Md Muktadir Mohsin</b>
        <br />
        Chairman & Founder
        <br />
        MA Education Global
      </>
    ),
  },
  {
    key: "founder2",
    name: "Md Atiqur Rahman",
    title: "Director",
    message: (
      <>
        <b>Dear Students,</b>
        <br />
        <br />
        As a proud graduate of the University of Sunderland – London Campus, I
        know how life changing the journey of studying abroad can be. It opens
        doors to new experiences, global opportunities, and personal growth.
        <br />
        <br />
        At MA Education Global, our mission is to guide you with care and
        experience. If you're ready to take the next step in your academic
        journey, we're here to support you every step of the way. Dream big —
        your future starts now.
        <br />
        <br />
        Warm wishes,
        <br />
        <b>Md Atiqur Rahman</b>
        <br />
        Director
        <br />
        MA Education Global
      </>
    ),
  },
  {
    key: "founder3",
    name: "Al-Amin Hossain",
    title: "Founder & CEO",
    image: "/images/ceo.png",
    message: (
      <>
        <b>Dear Students, Parents, and Partners,</b>
        <br />
        <br />
        I am honored to welcome you on behalf of MA Education. As the Founder
        and CEO, it brings me immense pride to lead an organization that is
        dedicated to empowering students to achieve them global education
        dreams.
        <br />
        <br />
        With over seven years of experience in the international education
        industry, I have had the privilege of working closely with top agencies
        in Bangladesh and building strong partnerships with reputed universities
        across multiple destinations. My journey has been rooted in one mission:
        to guide students towards the right opportunities, with transparency,
        integrity, and expert advice.
        <br />
        <br />
        At MA Education, we believe every student deserves access to world-class
        education and the right counseling to make informed decisions. Our team
        is committed to offering personalized support, and our strong database
        of students and global institutions allows us to match the right talent
        with the right destination—whether that's in the UK, Canada, Australia,
        the USA, or other leading countries.
        <br />
        <br />
        We are more than an education consultancy—we are a bridge between dreams
        and reality. Thank you for trusting us with your future.
        <br />
        <br />
        Warm regards,
        <br />
        <b>Al-Amin Hossain</b>
        <br />
        Founder & CEO
        <br />
        MA Education
      </>
    ),
  },
];

export default function FounderMessage() {
  const [current, setCurrent] = useState(0);
  const carouselRef = useRef<any>(null);

  // Sync carousel with dot navigation
  const handleDotClick = (idx: number) => {
    setCurrent(idx);
    // Embla API: scrollTo
    if (carouselRef.current && carouselRef.current.scrollTo) {
      carouselRef.current.scrollTo(idx);
    }
  };

  // Embla event: onSelect
  const handleSelect = (api: any) => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
  };

  return (
    <section className="container mx-auto w-full">
      <div className="mb-6 text-center">
        <span className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gray-500 md:text-sm">
          &#9642; HERE IS
        </span>
        <h2 className="text-3xl font-bold text-black sm:text-3xl md:text-4xl">
          Message from Our Founders
        </h2>
      </div>
      <div className="w-full">
        <Carousel
          className="mx-auto rounded-xl"
          setApi={(api) => {
            if (api) {
              carouselRef.current = api;
              api.on("select", () => handleSelect(api));
            }
          }}
          opts={{ align: "start" }}
        >
          <CarouselContent>
            {messages.map((msg, i) => (
              <CarouselItem
                key={msg.key}
                className="grid grid-cols-1 select-none items-stretch overflow-hidden rounded-2xl bg-[#FAFAFA] shadow-sm md:grid-cols-4"
              >
                {/* Left: Founder image on red - only show if image exists */}
                {msg.image && (
                  <div className="relative flex min-h-[28rem] flex-1 flex-col items-start justify-end overflow-hidden rounded-t-xl bg-[#ED1B24] p-6 sm:min-w-[20rem] sm:rounded-tr-none sm:p-8 md:col-span-1 md:rounded-l-xl md:rounded-tr-none lg:min-h-[32rem]">
                    {/* Background circle */}
                    <div
                      className="absolute -bottom-1/3 left-0 h-[160%] w-[140%] rounded-full bg-white/10"
                      style={{ transform: "translate(-35%, 25%)" }}
                    />
                    <img
                      src={msg.image}
                      alt={msg.name}
                      className="absolute bottom-0 left-0 z-10 w-full"
                      style={{ transform: "scale(1.15)" }}
                    />
                  </div>
                )}
                {/* Right: Message */}
                <div className={`flex flex-1 flex-col justify-center p-6 md:p-10 ${msg.image ? 'md:col-span-3' : 'md:col-span-4'}`}>
                  <div className="text-sm leading-relaxed text-black sm:text-base md:text-lg">
                    {msg.message}
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        {/* Custom Dots */}
        <div className="mt-6 flex justify-center gap-4">
          {messages.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Go to message ${idx + 1}`}
              onClick={() => handleDotClick(idx)}
              className={`flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all duration-200 focus:outline-none sm:h-5 sm:w-5 ${current === idx ? "scale-110 border-[#ED1B24] bg-[#ED1B24]" : "border-gray-300 bg-gray-200"}`}
              style={{
                boxShadow: current === idx ? "0 0 0 2px #fff" : undefined,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
