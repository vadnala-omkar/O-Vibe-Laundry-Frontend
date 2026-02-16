// import { ArrowRight, Clock, ShieldCheck, Truck } from "lucide-react";
// import heroImg from "../assets/hero-laundry.jpg";

// const Hero = () => {
//   return (
//     <section
//       className="relative w-full h-screen flex items-center"
//       style={{
//         backgroundImage: `url(${heroImg})`,
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//       }}
//     >
//       {/* Dark Overlay */}
//       <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent"></div>

//       {/* Content */}
//       <div className="relative z-10 px-6 md:px-16 lg:px-24 text-white max-w-3xl">
        
//         {/* Badge */}
//         <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-6 border border-white/20">
//           ⭐ Rated #1 Laundry Service
//         </div>

//         {/* Heading */}
//         <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
//           Fresh, Clean Laundry <br />
//           <span className="text-sky-400">
//             Delivered to Your Door
//           </span>
//         </h1>

//         {/* Subtitle */}
//         <p className="mt-6 text-lg text-gray-200">
//           Say goodbye to laundry day stress. We pick up, clean, and deliver your
//           clothes fresh and folded — all within 24 hours.
//         </p>

//         {/* Buttons */}
//         <div className="flex flex-wrap gap-4 mt-8">
          
//           <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-sky-500 to-blue-700 font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300">
//             Schedule Pickup
//             <ArrowRight size={18} />
//           </button>

//           <button className="px-6 py-3 rounded-full border border-white/40 backdrop-blur-md hover:bg-white/10 transition">
//             View Services
//           </button>
//         </div>

//         {/* Features */}
//         <div className="flex flex-wrap gap-8 mt-10 text-sm text-gray-200">
          
//           <div className="flex items-center gap-2">
//             <Clock size={18} className="text-sky-400" />
//             24-Hour Turnaround
//           </div>

//           <div className="flex items-center gap-2">
//             <ShieldCheck size={18} className="text-sky-400" />
//             100% Satisfaction
//           </div>

//           <div className="flex items-center gap-2">
//             <Truck size={18} className="text-sky-400" />
//             Free Pickup & Delivery
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;
import { ArrowRight, Clock, ShieldCheck, Truck } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

import heroImg from "../assets/hero-laundry.jpg";
import BookingModal from "./BookingModal";

const Hero = () => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <section
        className="relative w-full h-screen flex items-center"
        style={{
          backgroundImage: `url(${heroImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent"></div>

        {/* Content */}
        <div className="relative z-10 px-6 md:px-16 lg:px-24 text-white max-w-3xl">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-6 border border-white/20">
            ⭐ Rated #1 Laundry Service
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Fresh, Clean Laundry <br />
            <span className="text-sky-400">
              Delivered to Your Door
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg text-gray-200">
            Say goodbye to laundry day stress. We pick up, clean, and deliver your
            clothes fresh and folded — all within 24 hours.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">
            
            {/* Popup Booking Button */}
            <button
              onClick={() => setOpenModal(true)}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-sky-500 to-blue-700 font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              Schedule Pickup
              <ArrowRight size={18} />
            </button>

            {/* Services Page Link */}
            <Link
              to="/services"
              className="px-6 py-3 rounded-full border border-white/40 backdrop-blur-md hover:bg-white/10 transition"
            >
              View Services
            </Link>

          </div>

          {/* Features */}
          <div className="flex flex-wrap gap-8 mt-10 text-sm text-gray-200">
            
            <div className="flex items-center gap-2">
              <Clock size={18} className="text-sky-400" />
              24-Hour Turnaround
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-sky-400" />
              100% Satisfaction
            </div>

            <div className="flex items-center gap-2">
              <Truck size={18} className="text-sky-400" />
              Free Pickup & Delivery
            </div>

          </div>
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

export default Hero;
