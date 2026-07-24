"use client"

import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ChevronDown, Menu } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [showNavbar, setShowNavbar] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [floating, setFloating] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY

      if (currentY === 0) {
        setFloating(false)
      } else if (currentY > 100 && currentY < lastScrollY) {
        setFloating(true)
      } else if (currentY > lastScrollY) {
        setFloating(false)
      }

      setLastScrollY(currentY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  const navigation = [
    { name: "Home", href: "/" },
    {
      name: "Study Destination",
      href: "/destinations",
      children: [
        { name: "USA", href: "/destinations/usa" },
        { name: "Australia", href: "/destinations/australia" },
        { name: "Canada", href: "/destinations/canada" },
        { name: "UK", href: "/destinations/uk" },
        { name: "Malaysia", href: "/destinations/malaysia" },
        { name: "New Zealand", href: "/destinations/new-zealand" },
        { name: "Denmark", href: "/destinations/denmark" },
        { name: "Sweden", href: "/destinations/sweden" },
        { name: "Ireland", href: "/destinations/ireland" },
        { name: "Hungary", href: "/destinations/hungary" },
        { name: "France", href: "/destinations/france" },
        { name: "Cyprus", href: "/destinations/cyprus" },
      ],
    },
    {
      name: "Services",
      href: "/services",
      children: [
        {
          name: "University Admission",
          href: "/services#university-admission",
        },
        { name: "Visa Processing", href: "/services#visa-processing" },
        { name: "Career Counseling", href: "/services#career-counseling" },
        {
          name: "Language Preparation",
          href: "/services#language-preparation",
        },
        { name: "Pre-Departure", href: "/services#pre-departure" },
      ],
    },
    { name: "Success Stories", href: "/success-stories" },
    { name: "Study Update & NEWS", href: "/study-updates" },
    { name: "About Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
  ]

  return (
    <header className={`z-50 w-full transition-all duration-300 ${floating ? "fixed top-6" : "absolute top-6"}`}>
      <div
        className={`container flex h-16 items-center justify-between rounded-xl border-b bg-white/90 shadow-sm backdrop-blur-xl transition-all duration-300`}
      >
        <div className="flex items-center gap-6 md:gap-10">
          <Link href="/" className="flex items-center space-x-2">
            <div className="relative h-8 w-8 overflow-hidden rounded-md shadow-sm md:h-10 md:w-10">
              <Image src="/images/main-logo.jpeg" alt="MA Education Logo" fill className="object-cover" priority />
            </div>
            <span className="text-lg font-bold md:text-xl">MA Education</span>
          </Link>
          <nav className="hidden gap-6 md:flex">
            {navigation.map((item) =>
              !item.children ? (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium transition-colors hover:text-primary"
                >
                  {item.name}
                </Link>
              ) : (
                <DropdownMenu key={item.name}>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary">
                    {item.name} <ChevronDown className="h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="border-gray-200/50 bg-white/90 backdrop-blur-sm">
                    {item.children.map((child) => (
                      <DropdownMenuItem key={child.name} asChild>
                        <Link href={child.href}>{child.name}</Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ),
            )}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Button asChild className="hidden md:flex">
            <Link href="/contact">Free Consultation</Link>
          </Button>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="pr-0">
              <div className="px-7">
                <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                  <div className="relative h-8 w-8 overflow-hidden rounded-md">
                    <Image src="/images/main-logo.jpeg" alt="MA Education Logo" fill className="object-cover" />
                  </div>
                  <span className="text-lg font-bold">MA Education</span>
                </Link>
              </div>
              <nav className="mt-8 flex flex-col gap-4 px-7">
                {navigation.map((item) => (
                  <div key={item.name}>
                    {!item.children ? (
                      <Link
                        href={item.href}
                        className="text-base font-medium transition-colors hover:text-primary"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ) : (
                      <div className="space-y-3">
                        <div className="text-base font-medium">{item.name}</div>
                        <div className="space-y-3 border-l border-border pl-4">
                          {item.children.map((child) => (
                            <Link
                              key={child.name}
                              href={child.href}
                              className="block text-sm text-muted-foreground hover:text-primary"
                              onClick={() => setIsOpen(false)}
                            >
                              {child.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                <Button asChild className="mt-4 w-full">
                  <Link href="/contact" onClick={() => setIsOpen(false)}>
                    Free Consultation
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
