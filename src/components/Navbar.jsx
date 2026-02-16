// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { Menu, X } from "lucide-react";


// import logo from "../assets/Logo.jpg";
// import BookingModal from "./BookingModal";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [openModal, setOpenModal] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 20);
//     };
//     window.addEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <nav
//       className={`fixed top-0 w-full z-50 transition-all duration-300 ${
//         isScrolled
//           ? "bg-white/70 backdrop-blur-lg shadow-md"
//           : "bg-transparent"
//       }`}
//     >
//       <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

//         {/* Logo */}
//         <Link to="/" className="flex items-center gap-3">
//           <img
//             src={logo}
//             alt="O-Vibe Laundry Logo"
//             className="w-14 h-14 object-contain"
//           />

//           <h1
//             style={{
//               fontFamily: "TheVeryVogue",
//               fontSize: "28px",
//               letterSpacing: "2px",
//               background: "linear-gradient(to right, #0ea5e9, #1d4ed8)",
//               WebkitBackgroundClip: "text",
//               WebkitTextFillColor: "transparent",
//             }}
//           >
//             O-Vibe Laundry
//           </h1>
//         </Link>

//         {/* Desktop Menu */}
//         <div className="hidden md:flex items-center gap-8">

//           {/* HOME */}
//           <a href="/" className="nav-link">
//             Home
//           </a>

//           {/* SERVICES PAGE */}
//           <Link to="/services" className="nav-link">
//             Services
//           </Link>

//           <Link to="/#about">About</Link>
//           <Link to="/#contact">Contact</Link>

//           {/* PRICING PAGE */}
//           <Link to="/pricing" className="nav-link">
//             Pricing
//           </Link>

//           {/* BOOK BUTTON */}
//           <Link
//             to="/book"
//             className="ml-4 px-5 py-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition"
//           >
//             Book Now
//           </Link>

//         </div>

//         {/* Mobile Button */}
//         <div className="md:hidden">
//           <button onClick={() => setIsOpen(!isOpen)}>
//             {isOpen ? <X size={28} /> : <Menu size={28} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-4">

//           <a href="/" onClick={() => setIsOpen(false)}>
//             Home
//           </a>

//           <Link to="/services" onClick={() => setIsOpen(false)}>
//             Services
//           </Link>

//           <a href="#about" onClick={() => setIsOpen(false)}>
//             About
//           </a>

//           <a href="#contact" onClick={() => setIsOpen(false)}>
//             Contact
//           </a>

//           <Link to="/pricing" onClick={() => setIsOpen(false)}>
//             Pricing
//           </Link>

//           <Link
//             to="/book"
//             className="block text-center bg-gradient-to-r from-sky-500 to-blue-700 text-white py-2 rounded-full"
//           >
//             Book Now
//           </Link>

//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

import logo from "../assets/Logo.jpg";
import BookingModal from "./BookingModal";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  // Scroll Blur Effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/70 backdrop-blur-lg shadow-md"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="O-Vibe Laundry Logo"
              className="w-14 h-14 object-contain"
            />

            <h1
              style={{
                fontFamily: "TheVeryVogue",
                fontSize: "28px",
                letterSpacing: "2px",
                background: "linear-gradient(to right, #0ea5e9, #1d4ed8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              O-Vibe Laundry
            </h1>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">

            <Link
              to="/"
              className="font-medium text-gray-700 hover:text-sky-600 transition"
            >
              Home
            </Link>

            <Link
              to="/services"
              className="font-medium text-gray-700 hover:text-sky-600 transition"
            >
              Services
            </Link>

            <Link
              to="/#about"
              className="font-medium text-gray-700 hover:text-sky-600 transition"
            >
              About
            </Link>

            <Link
              to="/#contact"
              className="font-medium text-gray-700 hover:text-sky-600 transition"
            >
              Contact
            </Link>

            <Link
              to="/pricing"
              className="font-medium text-gray-700 hover:text-sky-600 transition"
            >
              Pricing
            </Link>

            {/* Book Now Popup */}
            <button
              onClick={() => setOpenModal(true)}
              className="ml-4 px-5 py-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition"
            >
              Book Now
            </button>

          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* 📱 Mobile Dropdown — FIXED ALIGNMENT */}
        {isOpen && (
          <div className="md:hidden bg-white shadow-lg px-6 py-6 space-y-5 text-center animate-fadeIn">

            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="block text-gray-700 font-medium hover:text-sky-600 transition py-2 border-b"
            >
              Home
            </Link>

            <Link
              to="/services"
              onClick={() => setIsOpen(false)}
              className="block text-gray-700 font-medium hover:text-sky-600 transition py-2 border-b"
            >
              Services
            </Link>

            <Link
              to="/#about"
              onClick={() => setIsOpen(false)}
              className="block text-gray-700 font-medium hover:text-sky-600 transition py-2 border-b"
            >
              About
            </Link>

            <Link
              to="/#contact"
              onClick={() => setIsOpen(false)}
              className="block text-gray-700 font-medium hover:text-sky-600 transition py-2 border-b"
            >
              Contact
            </Link>

            <Link
              to="/pricing"
              onClick={() => setIsOpen(false)}
              className="block text-gray-700 font-medium hover:text-sky-600 transition py-2"
            >
              Pricing
            </Link>

            {/* Book Button */}
            <button
              onClick={() => {
                setOpenModal(true);
                setIsOpen(false);
              }}
              className="w-full mt-4 bg-gradient-to-r from-sky-500 to-blue-700 text-white py-3 rounded-full font-semibold shadow hover:shadow-lg transition"
            >
              Book Now
            </button>

          </div>
        )}
      </nav>

      {/* Booking Popup Modal */}
      <BookingModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
      />
    </>
  );
};

export default Navbar;
