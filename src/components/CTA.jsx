// import { ArrowRight } from "lucide-react";
// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import BookingModal from "./BookingModal";

// const CTA = () => {
//   return (
//     <section className="py-24 bg-gradient-to-r from-sky-500 to-blue-700 relative overflow-hidden">

//       {/* Background Glow Circles */}
//       <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
//       <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

//       <div className="max-w-5xl mx-auto px-6 text-center text-white relative z-10">

//         {/* Heading */}
//         <h2 className="text-3xl md:text-4xl font-bold">
//           Ready to experience the best laundry service?
//         </h2>

//         {/* Subtitle */}
//         <p className="mt-4 text-white/90 max-w-2xl mx-auto">
//           Book your pickup today and let O-Vibe Laundry take care of your clothes
//           with premium care, convenience, and fast delivery.
//         </p>

//         {/* Buttons */}
//         <div className="flex flex-wrap justify-center gap-4 mt-8">

//           {/* Book Now */}
//           <Link
//             to="/book"
//             className="flex items-center gap-2 px-6 py-3 bg-white text-sky-600 font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
//           >
//             Book Pickup
//             <ArrowRight size={18} />
//           </Link>

//           {/* Services */}
//           <Link
//             to="/services"
//             className="px-6 py-3 border border-white/60 rounded-full font-semibold hover:bg-white/10 transition"
//           >
//             View Services
//           </Link>

//         </div>

//       </div>
//     </section>
//   );
// };

// export default CTA;
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import BookingModal from "./BookingModal";

const CTA = () => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <section className="py-24 bg-gradient-to-r from-sky-500 to-blue-700 relative overflow-hidden">

        {/* Background Glow Circles */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

        <div className="max-w-5xl mx-auto px-6 text-center text-white relative z-10">

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to experience the best laundry service?
          </h2>

          {/* Subtitle */}
          <p className="mt-4 text-white/90 max-w-2xl mx-auto">
            Book your pickup today and let O-Vibe Laundry take care of your clothes
            with premium care, convenience, and fast delivery.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">

            {/* Book Now Popup Button */}
            <button
              onClick={() => setOpenModal(true)}
              className="flex items-center gap-2 px-6 py-3 bg-white text-sky-600 font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Book Pickup
              <ArrowRight size={18} />
            </button>

            {/* Services Page Link */}
            <Link
              to="/services"
              className="px-6 py-3 border border-white/60 rounded-full font-semibold hover:bg-white/10 transition"
            >
              View Services
            </Link>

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

export default CTA;
