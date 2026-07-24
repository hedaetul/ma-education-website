export default function CallToAction() {
  return (
    <section className="relative w-full overflow-hidden bg-[#ED1B24] py-20">
      {/* Large background circle */}
      <div
        className="absolute left-0 top-0 h-[900px] w-[900px] -translate-x-1/3 -translate-y-1/3 rounded-full bg-white/10"
        style={{ zIndex: 1 }}
      />
      <div className="container relative z-10 mx-auto flex flex-col items-center justify-between gap-12 px-4 md:flex-row">
        {/* Left content */}
        <div className="max-w-xl flex-1">
          <span className="mb-4 block text-xs md:text-sm uppercase tracking-widest text-white/80">
            &#9642; Get Started
          </span>
          <h2 className="mb-4 text-3xl font-bold text-white md:text-5xl">
            Ready to Begin{" "}
            <span className="font-serif font-normal italic">Your Next</span>
            <br />
            <span className="font-serif font-normal italic">Move?</span>
          </h2>
          <p className="mb-8 text-base text-white/90 ">
            Let's Discuss Your Next Goal and the Steps to Achieve It
          </p>
          {/* Card */}
          <div className="flex max-w-md items-center rounded-xl bg-white/10 p-4 pr-6 backdrop-blur-sm">
            <img
              src="/ceo-portrait.png"
              alt="MA Education Team"
              className="mr-4 h-14 w-14 rounded-lg object-cover"
            />
            <div className="flex-1">
              <div className="text-lg font-semibold text-white">
                MA Education Team
              </div>
              <div className="text-xs text-white/80">Support Assistant</div>
            </div>
            <button className="ml-4 rounded-lg bg-green-900 px-5 py-2 font-semibold text-white transition hover:bg-green-800">
              Schedule Your Call
            </button>
          </div>
        </div>
        {/* Right image */}
        <div className="flex flex-1 items-center justify-center">
          <div className="flex h-[400px] w-[320px] items-center justify-center overflow-hidden rounded-2xl bg-white/10">
            <img
              src="/images/young-smiling-student-intern-with-bg.png"
              alt="Student"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
