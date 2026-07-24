import { ThemeProvider } from "@/components/theme-provider";
import { PopupDialog } from "@/components/ui/popup-dialog";
import { Geist } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata = {
  title: "MA Education - Your Gateway to Global Education",
  description:
    "MA Education is Bangladesh's leading education consultancy guiding students to study abroad in countries like the USA, Australia, Malaysia, Canada, and more.",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={geist.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <PopupDialog />
        </ThemeProvider>

        {/* Structured Data for Organization */}
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              name: "MA Education",
              url: "https://maeducationglobal.com",
              logo: "https://maeducationglobal.com/images/main-logo.jpeg",
              description:
                "MA Education is Bangladesh's leading education consultancy guiding students to study abroad in countries like the USA, Australia, Malaysia, Canada, and more.",
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "Flat 6A, House 11, Garab E Newaz Avenue, Sector 13, Uttara, Dhaka – 1230",
                addressLocality: "Uttara",
                addressRegion: "Dhaka",
                postalCode: "1230",
                addressCountry: "BD",
              },
              telephone: "+880 1307-399329",
              email: "maeducationbd@gmail.com",
              sameAs: [
                "https://www.facebook.com/maeducation",
                "https://www.instagram.com/maeducation",
                "https://www.linkedin.com/company/maeducation",
              ],
            }),
          }}
        />

        {/* Structured Data for Local Business */}
        <Script
          id="localbusiness-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "MA Education",
              image: "https://maeducationglobal.com/images/main-logo.jpeg",
              "@id": "https://maeducationglobal.com",
              url: "https://maeducationglobal.com",
              telephone: "+880 1307-399329",
              priceRange: "$$",
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "Flat 6A, House 11, Garab E Newaz Avenue, Sector 13, Uttara, Dhaka – 1230",
                addressLocality: "Uttara",
                addressRegion: "Dhaka",
                postalCode: "1230",
                addressCountry: "BD",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 23.8728568,
                longitude: 90.3984184,
              },
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday",
                ],
                opens: "09:00",
                closes: "18:00",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
