export default function Metrics() {
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <span className="text-xs uppercase tracking-widest text-gray-500 md:text-sm">
          &#9642;About MA Education
        </span>
        <h2 className="mt-2 text-2xl font-bold text-black md:text-5xl">
          Empowering Your Global Education: Comprehensive Metrics and Insights
          for a Successful Study Abroad Experience
        </h2>
      </div>
      <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
        {/* Big red card */}
        <div className="relative flex min-h-[180px] flex-col justify-end overflow-hidden rounded-xl bg-gradient-to-br from-[#ED1B24] to-red-500 p-6 sm:min-h-[220px] sm:p-8">
          <div
            className="absolute bottom-0 left-0 h-[120%] w-[80%] rounded-full bg-white/10"
            style={{
              transform: "translate(-35%, 25%)",
            }}
          />

          <span className="z-10 text-4xl font-bold text-white sm:text-6xl md:text-7xl">
            500+
          </span>
          <span className="z-10 mt-2 text-base font-medium text-white sm:text-lg">
            Partner Universities
          </span>
        </div>
        {/* Three white cards */}
        <div className="flex flex-col justify-between gap-4 sm:gap-6">
          <div className="flex min-h-[60px] items-center justify-start gap-12 rounded-xl bg-white p-4 shadow-sm sm:p-6">
            <img
              src="/icons/destination.svg"
              alt="Study Destinations Icon"
              className="mb-1 h-14 w-14 md:h-20 md:w-20"
            />
            <div className="flex flex-col items-start justify-start">
              <span className="text-xl font-bold text-black sm:text-2xl md:text-[3.5rem]">
                20+
              </span>
              <span className="mt-1 font-medium text-gray-500">
                Study Destinations
              </span>
            </div>
          </div>
          <div className="flex min-h-[60px] items-center justify-start gap-12 rounded-xl bg-white p-4 shadow-sm sm:p-6">
            <img
              src="/icons/success-metrics.svg"
              alt="Visa Success Rate Icon"
              className="mb-1 h-14 w-14 md:h-20 md:w-20"
            />
            <div className="flex flex-col items-start justify-start">
              <span className="text-xl font-bold text-black sm:text-2xl md:text-[3.5rem]">
                95%
              </span>
              <span className="mt-1 font-medium text-gray-500">
                Visa Success Rate
              </span>
            </div>
          </div>
          <div className="flex min-h-[60px] items-center justify-start gap-12 rounded-xl bg-white p-4 shadow-sm sm:p-6">
            <img
              src="/icons/student-placed.svg"
              alt="Students Placed Icon"
              className="mb-1 h-14 w-14 md:h-20 md:w-20"
            />
            <div className="flex flex-col items-start justify-start">
              <span className="text-xl font-bold text-black sm:text-2xl md:text-[3.5rem]">
                2000+
              </span>
              <span className="mt-1 font-medium text-gray-500">
                Students Placed
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
