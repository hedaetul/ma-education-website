export type CountryKey =
  | "canada"
  | "australia"
  | "usa"
  | "uk"
  | "france"
  | "new-zealand"
  | "ireland"
  | "cyprus"
  | "sweden"
  | "hungary"
  | "denmark"
  | "malaysia";

export interface DestinationContent {
  name: string;
  hero: {
    description: string;
    backgroundImage?: string;
  };
  universities: {
    heading: string;
    subheading?: string;
    ctaLabel?: string;
    ctaHref?: string;
    universities: {
      name: string;
      location: string;
      image: string;
    }[];
  };
  requirements: {
    heading: string;
    items: {
      icon: string;
      title: string;
      description: string;
    }[];
  };
  highlight: {
    image: string;
    title: string;
    description: string;
    bullets?: string[];
  };
  metadata: {
    title: string;
    description: string;
  };
}

export const destinationContent: Record<CountryKey, DestinationContent> = {
  canada: {
    name: "Canada",
    hero: {
      description:
        "Follow your passion for quality education in top-ranked institutions and flourish your potential in one of the world's most livable countries with excellent career opportunities.",
      backgroundImage: "/images/canada-hero-banner.jpg",
    },
    universities: {
      heading: "Across Canada",
      universities: [
        {
          name: "University of Waterloo",
          location: "Waterloo, Canada",
          image: "/images/universities/university-of-waterloo.png",
        },
        {
          name: "University of Toronto",
          location: "Toronto, Canada",
          image: "/images/universities/university-of-toronto.jpg",
        },
        {
          name: "Simon Fraser University",
          location: "Burnaby, Canada",
          image: "/images/universities/fraser-university.jpg",
        },
      ],
    },
    requirements: {
      heading: "Just Easy 3 Steps to Start Your Journey",
      items: [
        {
          icon: "/icons/visa-requirements.svg",
          title: "Visa Requirements",
          description:
            "Secure a student visa with our end-to-end guidance covering documentation, timelines, and interview preparation.",
        },
        {
          icon: "/icons/funding-in-canada.svg",
          title: "Funding Support",
          description:
            "Explore scholarships, grants, and assistantships tailored for international students headed to Canada.",
        },
        {
          icon: "/icons/education-system.svg",
          title: "Education System",
          description:
            "Understand Canada's world-class academic framework, co-op programs, and post-study work pathways.",
        },
      ],
    },
    highlight: {
      image: "/images/destinations/canada-2.jpg",
      title: "Safe, Peaceful, and Vibrant Environment",
      description:
        "Canada offers a safe, peaceful, and vibrant environment that fosters personal growth and academic success. With welcoming communities and a diverse cultural atmosphere, students can focus on their studies while enjoying a high quality of life.",
      bullets: [
        "World-renowned research opportunities",
        "Multi-cultural campuses with strong student support",
        "Generous post-study work and immigration options",
      ],
    },
    metadata: {
      title: "Study in Canada | MA Education",
      description:
        "Discover top universities in Canada, admission requirements, and visa information. Start your Canadian education journey with MA Education.",
    },
  },
  australia: {
    name: "Australia",
    hero: {
      description:
        "Experience innovative teaching, industry-connected programs, and an incredible lifestyle while studying in Australia's leading cities.",
      backgroundImage: "/images/destinations/australia-2.jpg",
    },
    universities: {
      heading: "Across Australia",
      universities: [
        {
          name: "University of Melbourne",
          location: "Melbourne, Australia",
          image: "/images/universities/melbourne.png",
        },
        {
          name: "University of Sydney",
          location: "Sydney, Australia",
          image: "/images/universities/sydney.png",
        },
        {
          name: "Australian National University",
          location: "Canberra, Australia",
          image: "/images/universities/university-of-sydney.png",
        },
      ],
    },
    requirements: {
      heading: "Three Simple Steps to Get Started",
      items: [
        {
          icon: "/icons/visa-requirements.svg",
          title: "Genuine Temporary Entrant",
          description:
            "Prepare your GTE statement, financial documents, and health cover to meet visa criteria effortlessly.",
        },
        {
          icon: "/icons/funding-in-canada.svg",
          title: "Funding & Scholarships",
          description:
            "Identify bursaries, tuition discounts, and work-study options that make Australian education affordable.",
        },
        {
          icon: "/icons/education-system.svg",
          title: "Academic Readiness",
          description:
            "Match your qualifications to Australia's AQF levels and ace English proficiency benchmarks.",
        },
      ],
    },
    highlight: {
      image: "/images/destinations/australia-2.jpg",
      title: "World-Class Education & Quality Life",
      description:
        "Australia blends academic excellence with an unbeatable lifestyle. From vibrant cities to inclusive campuses, students benefit from practical learning and globally recognized degrees.",
      bullets: [
        "Top 8 universities in the global top 100",
        "Flexible post-study work visas across major states",
        "Supportive international student community",
      ],
    },
    metadata: {
      title: "Study in Australia | MA Education",
      description:
        "Learn about top Australian universities, visa processes, and requirements for Bangladeshi students planning to study in Australia.",
    },
  },
  usa: {
    name: "USA",
    hero: {
      description:
        "Unlock unparalleled research facilities, internships, and networking opportunities across America's leading universities.",
      backgroundImage: "/images/international-student.png",
    },
    universities: {
      heading: "Across the United States",
      universities: [
        {
          name: "Harvard University",
          location: "Cambridge, USA",
          image: "/images/universities/harvard.png",
        },
        {
          name: "Stanford University",
          location: "California, USA",
          image: "/images/universities/stanford.png",
        },
        {
          name: "University of Toronto",
          location: "Partner School",
          image: "/images/universities/university-of-toronto.jpg",
        },
      ],
    },
    requirements: {
      heading: "Plan, Apply, and Depart with Confidence",
      items: [
        {
          icon: "/icons/visa-requirements.svg",
          title: "F-1 Visa Guidance",
          description:
            "Gather I-20 documents, pay SEVIS fees, and prepare for consular interviews with our advisors.",
        },
        {
          icon: "/icons/funding-in-canada.svg",
          title: "Funding & Assistantships",
          description:
            "Access scholarships, on-campus jobs, and assistantships to support your study plans in the USA.",
        },
        {
          icon: "/icons/education-system.svg",
          title: "Testing & Admissions",
          description:
            "Master SAT/ACT or GRE/GMAT requirements alongside English proficiency benchmarks like IELTS or TOEFL.",
        },
      ],
    },
    highlight: {
      image: "/images/education-seminar.png",
      title: "Innovation Capital of the World",
      description:
        "The USA hosts trailblazing universities with unmatched research output, incubators, and career networks. Students gain exposure to Fortune 500 companies and cutting-edge startups alike.",
      bullets: [
        "STEM OPT extensions up to 36 months",
        "Extensive alumni networks across industries",
        "Merit-based scholarships for international talent",
      ],
    },
    metadata: {
      title: "Study in USA | MA Education",
      description:
        "Explore top US universities, scholarships, and visa steps for Bangladeshi students aiming for American degrees.",
    },
  },
  uk: {
    name: "United Kingdom",
    hero: {
      description:
        "Earn respected British qualifications with accelerated degree routes, rich heritage, and modern industry alignment.",
      backgroundImage: "/images/destinations/uk-2.jpg",
    },
    universities: {
      heading: "Across the United Kingdom",
      universities: [
        {
          name: "University of Oxford",
          location: "Oxford, UK",
          image: "/images/universities/oxford.png",
        },
        {
          name: "University of Cambridge",
          location: "Cambridge, UK",
          image: "/images/universities/oxford.png",
        },
        {
          name: "City, University of London",
          location: "London, UK",
          image: "/images/universities/british-columbia.png",
        },
      ],
    },
    requirements: {
      heading: "Your Roadmap to UK Admissions",
      items: [
        {
          icon: "/icons/visa-requirements.svg",
          title: "Student Route Visa",
          description:
            "Compile CAS letters, proof of funds, and TB tests to breeze through the visa process.",
        },
        {
          icon: "/icons/funding-in-canada.svg",
          title: "Tuition & Scholarships",
          description:
            "Discover Chevening, GREAT Scholarships, and institutional awards that reward academic excellence.",
        },
        {
          icon: "/icons/education-system.svg",
          title: "Academic Requirements",
          description:
            "Align your qualifications with UK degree pathways and prepare standout personal statements.",
        },
      ],
    },
    highlight: {
      image: "/images/destinations/uk-2.jpg",
      title: "Gateway to World-Class British Education",
      description:
        "From Oxbridge traditions to modern Russell Group universities, the UK offers flexible programs, global recognition, and vibrant student cities rich in culture and history.",
      bullets: [
        "Graduate Route visa with 2-year stay back",
        "Access to Europe's business and research hubs",
        "Extensive academic support and career services",
      ],
    },
    metadata: {
      title: "Study in UK | MA Education",
      description:
        "Discover world-class education opportunities in the United Kingdom. Expert guidance for Bangladeshi students seeking admission to prestigious UK universities.",
    },
  },
  france: {
    name: "France",
    hero: {
      description:
        "Immerse yourself in France's blend of academic excellence, cultural richness, and globally ranked institutions.",
      backgroundImage: "/images/education-seminar.png",
    },
    universities: {
      heading: "Across France",
      universities: [
        {
          name: "Sorbonne University",
          location: "Paris, France",
          image: "/images/destinations/canada-2.jpg",
        },
        {
          name: "École Polytechnique",
          location: "Palaiseau, France",
          image: "/images/destinations/australia-2.jpg",
        },
        {
          name: "HEC Paris",
          location: "Jouy-en-Josas, France",
          image: "/images/destinations/uk-2.jpg",
        },
      ],
    },
    requirements: {
      heading: "Plan Your French Study Adventure",
      items: [
        {
          icon: "/icons/visa-requirements.svg",
          title: "Campus France & Visa",
          description:
            "Navigate the Campus France application, interview, and long-stay visa formalities with ease.",
        },
        {
          icon: "/icons/funding-in-canada.svg",
          title: "Scholarships & Aid",
          description:
            "Apply for Eiffel Excellence, Erasmus+, and institutional scholarships tailored for international students.",
        },
        {
          icon: "/icons/education-system.svg",
          title: "Language & Academics",
          description:
            "Meet French or English proficiency requirements and choose between Grandes Écoles or public universities.",
        },
      ],
    },
    highlight: {
      image: "/images/education-seminar.png",
      title: "Live and Learn in the Heart of Europe",
      description:
        "France offers world-leading art, fashion, business, and engineering schools set against a backdrop of iconic cities and vibrant student life.",
      bullets: [
        "Affordable tuition with generous subsidies",
        "Rich cultural experiences and travel opportunities",
        "Innovative programs taught in English and French",
      ],
    },
    metadata: {
      title: "Study in France | MA Education",
      description:
        "Plan your higher studies in France with expert support on applications, visas, and scholarships for Bangladeshi students.",
    },
  },
  "new-zealand": {
    name: "New Zealand",
    hero: {
      description:
        "Study amidst New Zealand's breathtaking landscapes, cutting-edge campuses, and supportive communities.",
      backgroundImage: "/images/girl-with-camera.jpg",
    },
    universities: {
      heading: "Across New Zealand",
      universities: [
        {
          name: "University of Auckland",
          location: "Auckland, New Zealand",
          image: "/images/destinations/canada-2.jpg",
        },
        {
          name: "Victoria University of Wellington",
          location: "Wellington, New Zealand",
          image: "/images/destinations/australia-2.jpg",
        },
        {
          name: "University of Otago",
          location: "Dunedin, New Zealand",
          image: "/images/destinations/uk-2.jpg",
        },
      ],
    },
    requirements: {
      heading: "From Offer Letter to Kiwi Classroom",
      items: [
        {
          icon: "/icons/visa-requirements.svg",
          title: "Student Visa Essentials",
          description:
            "Organize proof of funds, medicals, and insurance to finalize your New Zealand student visa.",
        },
        {
          icon: "/icons/funding-in-canada.svg",
          title: "Financial Planning",
          description:
            "Learn about part-time work rights, scholarships, and tuition payment schedules.",
        },
        {
          icon: "/icons/education-system.svg",
          title: "Academic Pathways",
          description:
            "Choose between foundation, diploma, or direct degree entry aligned with your academic background.",
        },
      ],
    },
    highlight: {
      image: "/images/girl-with-camera.jpg",
      title: "Study in a Safe and Welcoming Nation",
      description:
        "New Zealand combines small class sizes with world-leading research output. Students enjoy a relaxed lifestyle, friendly locals, and endless outdoor adventures.",
      bullets: [
        "Work up to 20 hours during semesters",
        "3-year post-study work rights for degree holders",
        "PR-friendly immigration policies for graduates",
      ],
    },
    metadata: {
      title: "Study in New Zealand | MA Education",
      description:
        "Learn about New Zealand universities, scholarships, and visa processes tailored for Bangladeshi students.",
    },
  },
  ireland: {
    name: "Ireland",
    hero: {
      description:
        "Join Ireland's dynamic tech and business ecosystem with globally connected universities and industry partnerships.",
      backgroundImage: "/images/international-student.png",
    },
    universities: {
      heading: "Across Ireland",
      universities: [
        {
          name: "Trinity College Dublin",
          location: "Dublin, Ireland",
          image: "/images/destinations/canada-2.jpg",
        },
        {
          name: "University College Dublin",
          location: "Dublin, Ireland",
          image: "/images/destinations/australia-2.jpg",
        },
        {
          name: "National University of Ireland Galway",
          location: "Galway, Ireland",
          image: "/images/destinations/uk-2.jpg",
        },
      ],
    },
    requirements: {
      heading: "Unlock Your Irish Study Plans",
      items: [
        {
          icon: "/icons/visa-requirements.svg",
          title: "Visa & GNIB",
          description:
            "Prepare financial proof, medical insurance, and GNIB registration for seamless visa approval.",
        },
        {
          icon: "/icons/funding-in-canada.svg",
          title: "Tuition & Living Costs",
          description:
            "Budget with instalment plans, scholarships, and flexible part-time work rights.",
        },
        {
          icon: "/icons/education-system.svg",
          title: "Academic Preparation",
          description:
            "Map your qualifications to NFQ levels and craft compelling SOPs for Irish institutions.",
        },
      ],
    },
    highlight: {
      image: "/images/education-seminar.png",
      title: "The Silicon Valley of Europe",
      description:
        "Ireland is home to Europe's top tech giants and thriving startups. Students benefit from paid internships, research collaborations, and a friendly pathway to long-term careers.",
      bullets: [
        "24-month stay-back for graduate students",
        "English-speaking, innovation-driven economy",
        "Culturally rich cities with vibrant nightlife",
      ],
    },
    metadata: {
      title: "Study in Ireland | MA Education",
      description:
        "Plan your Irish education journey with guidance on university selection, scholarships, and visas.",
    },
  },
  cyprus: {
    name: "Cyprus",
    hero: {
      description:
        "Benefit from affordable tuition, Mediterranean living, and internationally recognized degrees in Cyprus.",
      backgroundImage: "/images/girl-with-camera.jpg",
    },
    universities: {
      heading: "Across Cyprus",
      universities: [
        {
          name: "University of Cyprus",
          location: "Nicosia, Cyprus",
          image: "/images/destinations/canada-2.jpg",
        },
        {
          name: "Cyprus University of Technology",
          location: "Limassol, Cyprus",
          image: "/images/destinations/australia-2.jpg",
        },
        {
          name: "European University Cyprus",
          location: "Engomi, Cyprus",
          image: "/images/destinations/uk-2.jpg",
        },
      ],
    },
    requirements: {
      heading: "Steps to Your Cypriot Campus",
      items: [
        {
          icon: "/icons/visa-requirements.svg",
          title: "Student Visa D-Type",
          description:
            "Handle offer letters, police clearance, and financial proof for timely visa approvals.",
        },
        {
          icon: "/icons/funding-in-canada.svg",
          title: "Budget Planning",
          description:
            "Estimate tuition, accommodation, and living expenses with flexible payment schedules.",
        },
        {
          icon: "/icons/education-system.svg",
          title: "Academic Checklist",
          description:
            "Verify academic transcripts, English test scores, and course prerequisites for your program.",
        },
      ],
    },
    highlight: {
      image: "/images/education-seminar.png",
      title: "Mediterranean Education Hub",
      description:
        "Cyprus delivers globally aligned curriculum in a safe, sunny, and student-friendly environment with strong links to the European job market.",
      bullets: [
        "Affordable tuition with quality teaching",
        "Diverse international student community",
        "Gateway to Europe, Asia, and Africa",
      ],
    },
    metadata: {
      title: "Study in Cyprus | MA Education",
      description:
        "Explore affordable European study options in Cyprus with visa, scholarship, and admission support.",
    },
  },
  sweden: {
    name: "Sweden",
    hero: {
      description:
        "Join Sweden's innovation-driven universities focused on sustainability, research, and student well-being.",
      backgroundImage: "/images/international-student.png",
    },
    universities: {
      heading: "Across Sweden",
      universities: [
        {
          name: "KTH Royal Institute of Technology",
          location: "Stockholm, Sweden",
          image: "/images/destinations/canada-2.jpg",
        },
        {
          name: "Lund University",
          location: "Lund, Sweden",
          image: "/images/destinations/australia-2.jpg",
        },
        {
          name: "Uppsala University",
          location: "Uppsala, Sweden",
          image: "/images/destinations/uk-2.jpg",
        },
      ],
    },
    requirements: {
      heading: "Secure Your Swedish Offer",
      items: [
        {
          icon: "/icons/visa-requirements.svg",
          title: "Residence Permit",
          description:
            "Prepare admission letters, financial proof, and insurance to finalize your Swedish residence permit.",
        },
        {
          icon: "/icons/funding-in-canada.svg",
          title: "Scholarships & Grants",
          description:
            "Apply for Swedish Institute scholarships and tuition waivers offered by universities.",
        },
        {
          icon: "/icons/education-system.svg",
          title: "Academic Portfolio",
          description:
            "Submit transcripts, motivation letters, and references tailored to Swedish application portals.",
        },
      ],
    },
    highlight: {
      image: "/images/education-seminar.png",
      title: "Innovation Meets Sustainability",
      description:
        "Sweden champions collaborative learning, entrepreneurship, and eco-friendly living, giving students a future-ready education.",
      bullets: [
        "Tuition waivers for high achievers",
        "Part-time work and post-study permits",
        "English-taught programs across disciplines",
      ],
    },
    metadata: {
      title: "Study in Sweden | MA Education",
      description:
        "Guidance on Swedish universities, residence permits, and scholarships for Bangladeshi students.",
    },
  },
  hungary: {
    name: "Hungary",
    hero: {
      description:
        "Study in Hungary's historic universities that balance affordable tuition with modern facilities.",
      backgroundImage: "/images/girl-with-camera.jpg",
    },
    universities: {
      heading: "Across Hungary",
      universities: [
        {
          name: "Eötvös Loránd University",
          location: "Budapest, Hungary",
          image: "/images/destinations/canada-2.jpg",
        },
        {
          name: "University of Debrecen",
          location: "Debrecen, Hungary",
          image: "/images/destinations/australia-2.jpg",
        },
        {
          name: "Budapest University of Technology",
          location: "Budapest, Hungary",
          image: "/images/destinations/uk-2.jpg",
        },
      ],
    },
    requirements: {
      heading: "Your Hungarian Study Checklist",
      items: [
        {
          icon: "/icons/visa-requirements.svg",
          title: "Residence Permit",
          description:
            "Secure admission letters, financial proof, and health insurance for your Hungarian residence permit.",
        },
        {
          icon: "/icons/funding-in-canada.svg",
          title: "Scholarships & Stipendium",
          description:
            "Leverage Stipendium Hungaricum and institutional scholarships covering tuition and living costs.",
        },
        {
          icon: "/icons/education-system.svg",
          title: "Documentation",
          description:
            "Prepare notarized transcripts, medical certificates, and statement of purpose for submission.",
        },
      ],
    },
    highlight: {
      image: "/images/education-seminar.png",
      title: "European Degree, Affordable Costs",
      description:
        "Hungary offers globally recognized degrees, English-taught programs, and a low cost of living in vibrant cities like Budapest.",
      bullets: [
        "Strong medical and engineering programs",
        "Safe campuses with rich cultural heritage",
        "Central European travel opportunities",
      ],
    },
    metadata: {
      title: "Study in Hungary | MA Education",
      description:
        "Get support for Hungarian university admissions, scholarships, and visa processing.",
    },
  },
  denmark: {
    name: "Denmark",
    hero: {
      description:
        "Join Denmark's student-centric campuses focused on sustainability, design thinking, and innovation.",
      backgroundImage: "/images/international-student.png",
    },
    universities: {
      heading: "Across Denmark",
      universities: [
        {
          name: "University of Copenhagen",
          location: "Copenhagen, Denmark",
          image: "/images/destinations/canada-2.jpg",
        },
        {
          name: "Aarhus University",
          location: "Aarhus, Denmark",
          image: "/images/destinations/australia-2.jpg",
        },
        {
          name: "Technical University of Denmark",
          location: "Kongens Lyngby, Denmark",
          image: "/images/destinations/uk-2.jpg",
        },
      ],
    },
    requirements: {
      heading: "Plan Your Danish Study Route",
      items: [
        {
          icon: "/icons/visa-requirements.svg",
          title: "Residence Permit",
          description:
            "Collect admission letters, financial proof, and housing confirmations for your Danish permit.",
        },
        {
          icon: "/icons/funding-in-canada.svg",
          title: "Scholarships & Grants",
          description:
            "Explore tuition waivers, government grants, and part-time work options to manage costs.",
        },
        {
          icon: "/icons/education-system.svg",
          title: "Application Portfolio",
          description:
            "Craft motivation letters and references that align with Denmark's project-based learning culture.",
        },
      ],
    },
    highlight: {
      image: "/images/education-seminar.png",
      title: "Happiest Nation, Future-Ready Degrees",
      description:
        "Denmark is celebrated for quality of life, progressive values, and collaborative classrooms that prepare students for global careers.",
      bullets: [
        "Part-time work rights during study",
        "Post-study permits up to 2 years",
        "English-taught programs across majors",
      ],
    },
    metadata: {
      title: "Study in Denmark | MA Education",
      description:
        "Navigate Danish university admissions, scholarships, and residence permits with MA Education.",
    },
  },
  malaysia: {
    name: "Malaysia",
    hero: {
      description:
        "Choose Malaysia for cost-effective, multicultural education with global branch campuses and progressive programs.",
      backgroundImage: "/images/destinations/malaysia.png",
    },
    universities: {
      heading: "Across Malaysia",
      universities: [
        {
          name: "University of Malaya",
          location: "Kuala Lumpur, Malaysia",
          image: "/images/universities/malaya.png",
        },
        {
          name: "City University Malaysia",
          location: "Petaling Jaya, Malaysia",
          image: "/images/universities/city-university-malaysia.jpg",
        },
        {
          name: "Monash University Malaysia",
          location: "Subang Jaya, Malaysia",
          image: "/images/destinations/malaysia.png",
        },
      ],
    },
    requirements: {
      heading: "Smooth Entry to Malaysian Campuses",
      items: [
        {
          icon: "/icons/visa-requirements.svg",
          title: "Student Pass",
          description:
            "Submit offer letters, health checks, and passport documents to secure your Malaysian student pass.",
        },
        {
          icon: "/icons/funding-in-canada.svg",
          title: "Affordable Tuition",
          description:
            "Plan finances with installment options, scholarships, and part-time work opportunities.",
        },
        {
          icon: "/icons/education-system.svg",
          title: "Academic Preparation",
          description:
            "Meet entry requirements for foundation, diploma, or degree programs delivered in English.",
        },
      ],
    },
    highlight: {
      image: "/images/destinations/malaysia.png",
      title: "Asia's Multicultural Education Hub",
      description:
        "Malaysia offers internationally recognized degrees, twinning programs, and a vibrant lifestyle at a fraction of Western costs.",
      bullets: [
        "Global branch campuses from the UK and Australia",
        "Halal-friendly, diverse living environment",
        "Strategic location with world-class infrastructure",
      ],
    },
    metadata: {
      title: "Study in Malaysia | MA Education",
      description:
        "Get expert support for Malaysian university applications, visas, and scholarship opportunities.",
    },
  },
};


