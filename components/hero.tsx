import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";
import { Geist, Newsreader } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

const geist = Geist({
  subsets: ["latin"],
});

const newsReader = Newsreader({
  subsets: ["latin", "latin-ext"],
  style: ["italic"],
});

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-end justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-banner.jpg"
          alt="Hero Section Banner"
          fill
          className="h-full w-full object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Main content */}
      <div className="container relative z-10 mx-auto flex min-h-[600px] flex-col items-center justify-between p-4 md:flex-row">
        <div className="w-full max-w-xl space-y-6 pb-10 pt-20 text-white md:pb-0 md:pt-0">
          <h1 className="font-[geist] text-3xl font-semibold leading-tight drop-shadow-lg sm:text-4xl md:text-[2.75rem] lg:text-[3.5rem]">
            Begin Your Global <br />
            <span className="font-[newsReader] font-normal italic">
              Education Journey Today
            </span>
          </h1>
          <p className="font-[geist] text-base drop-shadow-md max-w-lg">
            Professional guidance for Bangladeshi students seeking quality
            education in the USA, UK, Canada, Australia, New Zealand, Ireland, 
            Denmark, Sweden, Hungary, France, Cyprus, Malaysia, and beyond.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button
              size="lg"
              className="rounded-xl bg-primary font-semibold text-white shadow-lg hover:bg-primary/90"
              asChild
            >
              <Link href="/contact">Get Free Consultation</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-xl font-semibold text-black hover:bg-transparent"
              asChild
            >
              <Link href="/destinations">Explore Destinations</Link>
            </Button>
          </div>
          {/* Star rating and reviews */}
          <div className="flex flex-wrap items-center gap-3 pt-4">
            {/* Avatars */}
            <div className="flex -space-x-1">
              <Avatar className="size-7 ring-2 ring-white">
                <AvatarImage src="/hero-avatar-1.png" alt="User 1" />
                <AvatarFallback>U1</AvatarFallback>
              </Avatar>
              <Avatar className="size-7 ring-2 ring-white">
                <AvatarImage src="/hero-avatar-2.png" alt="User 2" />
                <AvatarFallback>U2</AvatarFallback>
              </Avatar>
              <Avatar className="size-7 ring-2 ring-white">
                <AvatarImage src="/hero-avatar-3.png" alt="User 3" />
                <AvatarFallback>U3</AvatarFallback>
              </Avatar>
            </div>
            {/* Stars */}
            <div className="ml-4 flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-[#C1C1C1] text-[#C1C1C1]"
                />
              ))}
            </div>
            <span className="ml-4 font-[geist] text-lg font-semibold text-white/90">
              4.8/5
            </span>
            <span className="ml-2 font-[geist] text-base font-medium text-white/90">
              610+ Reviews
            </span>
          </div>
        </div>
        {/* Floating card: hidden on mobile, visible on md+ */}
        <div className="absolute bottom-4 right-4 z-20 hidden md:block">
          <Card className="w-80 overflow-hidden rounded-2xl bg-white/90 shadow-2xl">
            <div className="relative h-64 w-full">
              <Image
                src="/girl-with-book.jpg"
                alt="A girl reading in library"
                fill
                className="object-cover"
                sizes="320px"
                priority
              />
            </div>
            <div className="p-4">
              <div className="mb-1 text-xs text-gray-500">
                Get Scholarships at Top Universities
              </div>
              <div className="text-base font-semibold text-gray-800">
                Apply now and unlock your academic future
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
