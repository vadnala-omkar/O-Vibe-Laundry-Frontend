import { Sparkles, Shield, Shirt, Truck } from "lucide-react";

// Correct image imports (based on your assets folder .jpg)
import washImg from "../assets/wash-fold.jpg";
import dryImg from "../assets/dry-clean.jpg";
import ironImg from "../assets/ironing.jpg";
import pickupImg from "../assets/pickup.jpg";

const services = [
  {
    title: "Wash & Fold",
    desc: "Professional washing and folding service for your everyday clothes.",
    price1: "Regular: ₹88 / 7kg",
    price2: "Deluxe: ₹128 / 7kg",
    img: washImg,
    icon: <Sparkles size={28} />,
    popular: true,
  },
  {
    title: "Dry Cleaning",
    desc: "Expert dry cleaning for delicate fabrics and formal wear.",
    status: "Coming Soon",
    img: dryImg,
    icon: <Shield size={28} />,
  },
  {
    title: "Ironing",
    desc: "Neatly pressed clothes delivered wrinkle-free.",
    price1: "₹15 / Cloth",
    img: ironImg,
    icon: <Shirt size={28} />,
  },
  {
    title: "Pickup & Delivery",
    desc: "Convenient pickup and delivery service at your doorstep.",
    price1: "₹25 One-way",
    img: pickupImg,
    icon: <Truck size={28} />,
  },
];

const Services = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Our Services
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            From everyday laundry to delicate garments, we handle it all with
            care and precision.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
            >
              
              {/* Image Wrapper */}
              <div className="relative overflow-hidden rounded-t-2xl">

                {/* Most Popular Badge */}
                {service.popular && (
                  <div className="absolute top-4 right-4 bg-white text-sky-600 text-xs font-semibold px-3 py-1 rounded-full shadow-lg border border-sky-200 backdrop-blur-md z-10">
                    ⭐ Most Popular
                  </div>
                )}

                {/* Image */}
                <img
                  src={service.img}
                  alt={service.title}
                  className="h-44 w-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-6 text-center">
                
                {/* Icon */}
                <div className="flex justify-center text-sky-500 mb-3">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-gray-800">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 text-sm mt-2">
                  {service.desc}
                </p>

                {/* Pricing / Status */}
                <div className="mt-4 space-y-1">
                  
                  {service.status ? (
                    <p className="text-sky-600 font-semibold">
                      {service.status}
                    </p>
                  ) : (
                    <>
                      <p className="text-gray-800 font-semibold">
                        {service.price1}
                      </p>
                      {service.price2 && (
                        <p className="text-gray-600 text-sm">
                          {service.price2}
                        </p>
                      )}
                    </>
                  )}
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Services;
