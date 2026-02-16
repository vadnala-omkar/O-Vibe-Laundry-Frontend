// import { CheckCircle, Sparkles, Shield, Shirt } from "lucide-react";

// import washImg from "../assets/wash-fold.jpg";
// import dryImg from "../assets/dry-clean.jpg";
// import ironImg from "../assets/ironing.jpg";

// const services = [
//   {
//     title: "Regular Full Service",
//     price: "₹198.00 / 7kg",
//     min: "4kg minimum",
//     desc: "Complete wash, dry, and fold service with free local detergent and fabric conditioner.",
//     includes: [
//       "Professional washing with quality detergents",
//       "Free local fabric conditioner included",
//       "Proper sorting by color and fabric type",
//       "Gentle drying at optimal temperatures",
//       "Neat folding and packaging",
//       "24–48 hour turnaround",
//     ],
//     img: washImg,
//     icon: <Sparkles size={26} />,
//   },
//   {
//     title: "Dry Cleaning Service",
//     price: "Starts from ₹199",
//     min: "Per garment",
//     desc: "Premium dry cleaning for delicate fabrics, suits, and designer wear.",
//     includes: [
//       "Delicate fabric care",
//       "Advanced stain removal",
//       "Steam pressing",
//       "Luxury garment handling",
//       "Fabric protection treatment",
//     ],
//     img: dryImg,
//     icon: <Shield size={26} />,
//   },
//   {
//     title: "Ironing Service",
//     price: "₹15 / Cloth",
//     min: "No minimum",
//     desc: "Wrinkle-free ironing service for crisp and fresh clothes.",
//     includes: [
//       "Steam ironing",
//       "Crease perfection",
//       "Hygienic handling",
//       "Same day delivery",
//     ],
//     img: ironImg,
//     icon: <Shirt size={26} />,
//   },
// ];

// const ServicesPage = () => {
//   return (
//     <section className="pt-32 pb-24 bg-gray-50 min-h-screen">
//       <div className="max-w-7xl mx-auto px-6 space-y-16">

//         {/* Heading */}
//         <div className="text-center">
//           <h1 className="text-4xl font-bold text-gray-800">
//             Our Detailed Services
//           </h1>
//           <p className="text-gray-500 mt-3">
//             Premium laundry solutions designed for convenience and care.
//           </p>
//         </div>

//         {/* Cards */}
//         {services.map((service, index) => (
//           <div
//             key={index}
//             className="bg-white rounded-3xl shadow-md overflow-hidden grid lg:grid-cols-2"
//           >

//             {/* LEFT CONTENT */}
//             <div className="p-10">

//               {/* Title */}
//               <div className="flex items-center gap-3 mb-4">
//                 <div className="text-sky-600">
//                   {service.icon}
//                 </div>

//                 <h2 className="text-2xl font-bold text-gray-800">
//                   {service.title}
//                 </h2>
//               </div>

//               {/* Price */}
//               <div className="flex items-center gap-4 mb-6">
//                 <span className="text-2xl font-bold text-sky-600">
//                   {service.price}
//                 </span>

//                 <span className="text-gray-500 text-sm">
//                   {service.min}
//                 </span>
//               </div>

//               {/* Description */}
//               <p className="text-gray-600 leading-relaxed mb-6">
//                 {service.desc}
//               </p>

//               {/* Included */}
//               <div>
//                 <h4 className="font-semibold text-gray-800 mb-3">
//                   What’s Included:
//                 </h4>

//                 <div className="space-y-2">
//                   {service.includes.map((item, i) => (
//                     <div
//                       key={i}
//                       className="flex items-center gap-2 text-gray-600 text-sm"
//                     >
//                       <CheckCircle
//                         size={18}
//                         className="text-green-500"
//                       />
//                       {item}
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Button */}
//               <button className="mt-8 px-6 py-3 rounded-lg bg-gradient-to-r from-sky-500 to-blue-700 text-white font-semibold shadow hover:shadow-lg hover:scale-105 transition">
//                 Book Service
//               </button>

//             </div>

//             {/* RIGHT IMAGE */}
//             <div>
//               <img
//                 src={service.img}
//                 alt={service.title}
//                 className="w-full h-full object-cover"
//               />
//             </div>

//           </div>
//         ))}

//       </div>
//     </section>
//   );
// };

// export default ServicesPage;
import { useState } from "react";
import { CheckCircle, Sparkles, Shield, Shirt } from "lucide-react";

import washImg from "../assets/wash-fold.jpg";
import dryImg from "../assets/dry-clean.jpg";
import ironImg from "../assets/ironing.jpg";

import BookingModal from "../components/BookingModal";

const services = [
  {
    title: "Regular Full Service",
    price: "₹198.00 / 7kg",
    min: "4kg minimum",
    desc: "Complete wash, dry, and fold service with free local detergent and fabric conditioner.",
    includes: [
      "Professional washing with quality detergents",
      "Free local fabric conditioner included",
      "Proper sorting by color and fabric type",
      "Gentle drying at optimal temperatures",
      "Neat folding and packaging",
      "24–48 hour turnaround",
    ],
    img: washImg,
    icon: <Sparkles size={26} />,
  },
  {
    title: "Dry Cleaning Service",
    price: "Starts from ₹199",
    min: "Per garment",
    desc: "Premium dry cleaning for delicate fabrics, suits, and designer wear.",
    includes: [
      "Delicate fabric care",
      "Advanced stain removal",
      "Steam pressing",
      "Luxury garment handling",
      "Fabric protection treatment",
    ],
    img: dryImg,
    icon: <Shield size={26} />,
  },
  {
    title: "Ironing Service",
    price: "₹15 / Cloth",
    min: "No minimum",
    desc: "Wrinkle-free ironing service for crisp and fresh clothes.",
    includes: [
      "Steam ironing",
      "Crease perfection",
      "Hygienic handling",
      "Same day delivery",
    ],
    img: ironImg,
    icon: <Shirt size={26} />,
  },
];

const ServicesPage = () => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <section className="pt-32 pb-24 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 space-y-16">

          {/* Heading */}
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-800">
              Our Detailed Services
            </h1>
            <p className="text-gray-500 mt-3">
              Premium laundry solutions designed for convenience and care.
            </p>
          </div>

          {/* Cards */}
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-md overflow-hidden grid lg:grid-cols-2"
            >

              {/* LEFT CONTENT */}
              <div className="p-10">

                {/* Title */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-sky-600">
                    {service.icon}
                  </div>

                  <h2 className="text-2xl font-bold text-gray-800">
                    {service.title}
                  </h2>
                </div>

                {/* Price */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-2xl font-bold text-sky-600">
                    {service.price}
                  </span>

                  <span className="text-gray-500 text-sm">
                    {service.min}
                  </span>
                </div>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.desc}
                </p>

                {/* Included */}
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">
                    What’s Included:
                  </h4>

                  <div className="space-y-2">
                    {service.includes.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-gray-600 text-sm"
                      >
                        <CheckCircle
                          size={18}
                          className="text-green-500"
                        />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Popup Booking Button */}
                <button
                  onClick={() => setOpenModal(true)}
                  className="mt-8 px-6 py-3 rounded-lg bg-gradient-to-r from-sky-500 to-blue-700 text-white font-semibold shadow hover:shadow-lg hover:scale-105 transition"
                >
                  Book Service
                </button>

              </div>

              {/* RIGHT IMAGE */}
              <div>
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* Booking Popup Modal */}
      <BookingModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
      />
    </>
  );
};

export default ServicesPage;
