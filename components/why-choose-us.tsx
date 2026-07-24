const strengths = [
  {
    icon: "/icons/expert.svg",
    title: "Expert Counsellors",
    desc: "Our Team Has Specialized Knowledge Of International Education Systems And Requirements.",
  },
  {
    icon: "/icons/success.svg",
    title: "High Success Rate",
    desc: "95% Visa Success Rate, With Thousands Of Students Successfully Placed In Top Institutions Across The Globe.",
  },
  {
    icon: "/icons/support.svg",
    title: "End to End Support",
    desc: "Comprehensive Guidance From University Selection To Pre-Departure Orientation.",
  },
  {
    icon: "/icons/network.svg",
    title: "Global Network",
    desc: "Direct Partnerships With Over 500 Universities Across Multiple Countries.",
  },
  {
    icon: "/icons/personalized.svg",
    title: "Personalized Approach",
    desc: "Tailored Guidance Based On Your Academic Background, Career Goals, And Budget.",
  },
  {
    icon: "/icons/ethics.svg",
    title: "Ethical Practices",
    desc: "Transparent Processes And Honest Advice For The Best Student Outcomes.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="container mx-auto px-4 py-16">
      <span className="mb-2 block text-center text-xs md:text-sm uppercase tracking-widest text-gray-500">
        &#9642; Our Strengths
      </span>
      <h2 className="mb-12 text-center text-2xl font-bold text-black md:text-5xl">
        Why Choose MA Education?
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
        {strengths.map((item) => (
          <div
            key={item.title}
            className="relative flex flex-col items-center rounded-2xl bg-[#F7F8FA] p-6 text-center shadow-sm sm:p-8"
          >
            <div className="absolute left-1/2 top-0 flex -translate-x-1/2 flex-col items-center">
              <div className="mb-1 h-2 w-12 rounded-full bg-[#ED1B24]" />
              <div
                className="bg-white"
                style={{
                  clipPath:
                    "polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%)",
                  width: 48,
                  height: 48,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 2px 8px 0 rgba(0,0,0,0.04)",
                }}
              >
                <img src={item.icon} alt={item.title} className="h-7 w-7" />
              </div>
            </div>
            <div className="mx-2 mt-12 sm:mx-7">
              <h3 className="mb-2 text-base font-bold text-black sm:text-lg">
                {item.title}
              </h3>
              <div className="mb-4 h-px w-full bg-gray-200" />
              <p className="text-xs text-gray-600 sm:text-sm">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
