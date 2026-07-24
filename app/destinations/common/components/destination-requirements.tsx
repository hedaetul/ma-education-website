interface RequirementItem {
  icon: string;
  title: string;
  description: string;
}

interface DestinationRequirementsProps {
  heading: string;
  items: RequirementItem[];
}

export default function DestinationRequirements({
  heading,
  items,
}: DestinationRequirementsProps) {
  return (
    <section className="container mx-auto px-2 py-10 sm:px-4 sm:py-16">
      <div className="flex flex-col items-start justify-start">
        <span className="mb-2 block text-left text-sm uppercase tracking-widest text-gray-500">
          &#9642; Requirements
        </span>
        <h2 className="mb-8 max-w-full text-lg font-bold text-black sm:mb-12 sm:max-w-[25rem] sm:text-3xl md:text-4xl">
          {heading}
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:gap-8 md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="relative flex flex-col items-center rounded-2xl bg-[#F7F8FA] p-4 text-center shadow-sm sm:p-8"
          >
            <div className="absolute left-1/2 top-0 flex -translate-x-1/2 flex-col items-center">
              <div className="mb-1 h-2 w-10 rounded-full bg-[#ED1B24] sm:w-12" />
              <div
                className="bg-white"
                style={{
                  clipPath:
                    "polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%)",
                  width: 40,
                  height: 40,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 2px 8px 0 rgba(0,0,0,0.04)",
                }}
              >
                <img
                  src={item.icon}
                  alt={item.title}
                  className="h-6 w-6 sm:h-7 sm:w-7"
                />
              </div>
            </div>
            <div className="mx-2 mt-12 sm:mx-7">
              <h3 className="mb-2 text-sm font-bold text-black sm:text-lg">
                {item.title}
              </h3>
              <div className="mb-3 h-px w-full bg-gray-200 sm:mb-4" />
              <p className="text-xs text-gray-600 sm:text-sm">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


