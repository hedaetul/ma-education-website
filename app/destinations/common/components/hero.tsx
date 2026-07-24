import { Geist, Newsreader } from "next/font/google";
import Image from "next/image";

const geist = Geist({
  subsets: ["latin"],
});

const newsReader = Newsreader({
  subsets: ["latin", "latin-ext"],
  style: ["italic"],
});

interface HeroProps {
  countryName: string;
  description: string;
  backgroundImage?: string;
}

export default function Hero({
  countryName,
  description,
  backgroundImage = "/images/canada-hero-banner.jpg",
}: HeroProps) {
  return (
    <section className="relative flex min-h-[60vh] items-end justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage}
          alt="Hero Section Banner"
          fill
          className="h-full w-full object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Main content */}
      <div className="container relative z-10 mx-auto flex min-h-[400px] flex-col items-center justify-between px-2 py-8 sm:px-4 md:min-h-[600px] md:flex-row">
        <div className="w-full max-w-xl space-y-4 pb-6 pt-10 text-white sm:space-y-6 md:pb-0 md:pt-0">
          <h1 className="font-[geist] text-2xl font-semibold leading-tight drop-shadow-lg sm:text-4xl md:text-[2.75rem] lg:text-[3.5rem]">
            Start your Abroad <br />
            <span className="font-[newsReader] font-normal italic leading-normal">
              Study in {countryName}
            </span>
          </h1>
          <p className="font-[geist] text-sm drop-shadow-md sm:text-base">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
