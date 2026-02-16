import { CalendarCheck, Truck, Sparkles, PackageCheck } from "lucide-react";

const steps = [
  {
    id: "01",
    title: "Schedule Pickup",
    desc: "Book your laundry pickup through our website or app at your convenient time.",
    icon: <CalendarCheck size={28} />,
  },
  {
    id: "02",
    title: "We Collect",
    desc: "Our delivery partner arrives at your doorstep to collect your clothes safely.",
    icon: <Truck size={28} />,
  },
  {
    id: "03",
    title: "We Clean",
    desc: "Your clothes are washed, dried, and folded with utmost care and hygiene.",
    icon: <Sparkles size={28} />,
  },
  {
    id: "04",
    title: "We Deliver",
    desc: "Fresh, clean laundry delivered back to your doorstep on time.",
    icon: <PackageCheck size={28} />,
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            How It Works
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Getting your laundry done has never been easier. Just follow these
            simple steps.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-gray-50 rounded-2xl p-8 text-center shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border"
            >

              {/* Step Number */}
              <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-sky-500 to-blue-700 text-white text-sm font-bold w-12 h-12 flex items-center justify-center rounded-full shadow-lg">
                {step.id}
              </div>

              {/* Icon */}
              <div className="flex justify-center mb-5 mt-4">
                <div className="bg-gradient-to-r from-sky-500 to-blue-700 text-white p-4 rounded-xl shadow-md">
                  {step.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-gray-800">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                {step.desc}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
