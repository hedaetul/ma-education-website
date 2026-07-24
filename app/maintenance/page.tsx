"use client";

import { Card } from "@/components/ui/card";
import {
  Calendar,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function MaintenancePage() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    // Animate progress bar
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 80) return 80;
        return prev + 1;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="relative h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-red-50/30 to-slate-100 dark:from-slate-950 dark:via-red-950/20 dark:to-slate-900">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute -right-40 -top-40 h-96 w-96 animate-pulse rounded-full bg-primary/10 blur-3xl"
          style={{ animationDuration: "4s" }}
        />
        <div
          className="absolute -bottom-40 -left-40 h-96 w-96 animate-pulse rounded-full bg-primary/5 blur-3xl"
          style={{ animationDuration: "5s", animationDelay: "1s" }}
        />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: `linear-gradient(to right, #ED1C24 1px, transparent 1px), linear-gradient(to bottom, #ED1C24 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex h-screen items-center justify-center p-4 md:p-8">
        <Card
          className={`max-h-[95vh] w-full max-w-2xl overflow-y-auto border border-primary/10 bg-white/70 shadow-2xl shadow-primary/5 backdrop-blur-xl transition-all duration-700 ease-out dark:bg-slate-900/70 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {/* Decorative top bar */}
          <div className="h-2 w-full rounded-t-2xl bg-gradient-to-r from-primary via-primary/80 to-primary" />

          <div className="space-y-6 p-6 md:p-8">
            {/* Icon section with animation */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 animate-pulse rounded-full bg-primary/20 blur-xl" />
                <div className="animate-float relative rounded-2xl bg-gradient-to-br from-primary to-primary/80 p-5 shadow-xl shadow-primary/20">
                  <Clock className="h-10 w-10 text-white" />
                </div>
              </div>
            </div>

            {/* Main heading */}
            <div className="space-y-2 text-center">
              <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
                We'll Be Back Soon
              </h1>
              <p className="mx-auto max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
                We're currently performing scheduled maintenance to improve your
                experience. We apologize for any inconvenience.
              </p>
            </div>

            {/* Animated progress indicator */}
            <div className="space-y-3">
              <div className="flex justify-between text-sm font-medium">
                <span className="text-muted-foreground">
                  Maintenance Progress
                </span>
                <span className="text-primary">{progress}%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-muted shadow-inner">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary via-primary/90 to-primary shadow-lg shadow-primary/30 transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              {/* <p className="text-xs text-center text-muted-foreground">
                Expected completion: Today by 6:00 PM
              </p> */}
            </div>

            {/* Contact information */}
            <div className="pt-3">
              <p className="mb-3 text-center text-sm font-medium text-muted-foreground">
                Need immediate assistance?
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <a
                  href="mailto:maeducationbd@gmail.com"
                  className="group flex items-center justify-center gap-3 rounded-xl border border-primary/10 bg-primary/5 p-3 transition-all duration-300 hover:border-primary/20 hover:bg-primary/10 hover:shadow-lg hover:shadow-primary/10"
                >
                  <Mail className="h-5 w-5 text-primary transition-transform duration-300 group-hover:scale-110" />
                  <span className="text-md font-medium text-foreground transition-colors duration-300 group-hover:text-primary">
                    Email Us
                  </span>
                </a>
                <a
                  href="tel:+8801307399329"
                  className="group flex items-center justify-center gap-3 rounded-xl border border-primary/10 bg-primary/5 p-3 transition-all duration-300 hover:border-primary/20 hover:bg-primary/10 hover:shadow-lg hover:shadow-primary/10"
                >
                  <Phone className="h-5 w-5 text-primary transition-transform duration-300 group-hover:scale-110" />
                  <span className="text-md font-medium text-foreground transition-colors duration-300 group-hover:text-primary">
                    Call Us
                  </span>
                </a>
              </div>
            </div>

            {/* Office information */}
            <div className="border-t border-border pt-4">
              <div className="grid gap-3 sm:grid-cols-2">
                {/* Our Office */}
                <div className="rounded-xl border border-primary/10 bg-primary/5 p-5 transition-all duration-300 hover:border-primary/20 hover:bg-primary/10">
                  <div className="mb-2 flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    <h3 className="text-md font-semibold text-foreground">
                      Our Office
                    </h3>
                  </div>
                  <div className="space-y-0.5 text-sm text-muted-foreground">
                    <p>9 Garib-E-Newaz Avenue</p>
                    <p>House 11, Floor 6A</p>
                    <p>Uttara, Dhaka - 1230</p>
                  </div>
                </div>

                {/* Office Hours */}
                <div className="rounded-xl border border-primary/10 bg-primary/5 p-5 transition-all duration-300 hover:border-primary/20 hover:bg-primary/10">
                  <div className="mb-2 flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <h3 className="text-md font-semibold text-foreground">
                      Office Hours
                    </h3>
                  </div>
                  <div className="space-y-0.5 text-sm text-muted-foreground">
                    <p>Saturday - Thursday</p>
                    <p className="font-medium text-foreground">
                      9:00 AM - 6:00 PM
                    </p>
                    <p className="text-primary">Friday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social media links */}
            <div className="pt-2">
              <p className="mb-3 text-center text-sm text-muted-foreground">
                Stay connected with us
              </p>
              <div className="flex justify-center gap-2">
                {[
                  {
                    icon: Facebook,
                    href: "https://www.facebook.com/ma23education",
                    label: "Facebook",
                  },
                  // { icon: Twitter, href: "#", label: "Twitter" },
                  // { icon: Linkedin, href: "#", label: "LinkedIn" },
                  {
                    icon: Instagram,
                    href: "https://www.instagram.com/maeducation",
                    label: "Instagram",
                  },
                ].map((social, index) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="group relative rounded-xl bg-muted/50 p-2 text-muted-foreground transition-all duration-300 hover:scale-110 hover:bg-primary hover:text-white hover:shadow-lg hover:shadow-primary/30"
                    style={{
                      transitionDelay: `${index * 50}ms`,
                    }}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Footer note */}
            <div className="pt-2 text-center">
              <p className="text-sm text-muted-foreground">
                © 2026 MA Education. All rights reserved.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="animate-float-particle absolute h-2 w-2 rounded-full bg-primary/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes float-particle {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100px)
              translateX(${Math.random() > 0.5 ? "" : "-"}20px);
            opacity: 0;
          }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-float-particle {
          animation: float-particle 4s ease-in-out infinite;
        }
      `}</style>
    </main>
  );
}
