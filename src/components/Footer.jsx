import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import logo from "../assets/Logo.jpg";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="O-Vibe Laundry Logo"
              className="w-16 h-16 object-contain"
            />

            <h2
              style={{
                fontFamily: "TheVeryVogue",
                fontSize: "24px",
                letterSpacing: "2px",
              }}
              className="text-white"
            >
              O-Vibe Laundry
            </h2>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-gray-400">
            Premium doorstep laundry service designed for convenience,
            hygiene, and care. We pick up, clean, and deliver — fresh
            every time.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            {[Facebook, Instagram, Twitter].map((Icon, i) => (
              <div
                key={i}
                className="bg-gray-800 p-2 rounded-full hover:bg-gradient-to-r from-sky-500 to-blue-700 cursor-pointer transition"
              >
                <Icon size={18} />
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-6">
            Quick Links
          </h3>

          <ul className="space-y-3 text-sm">
            {["Home", "Services", "About", "Contact"].map((item, i) => (
              <li
                key={i}
                className="hover:text-sky-400 cursor-pointer transition"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-6">
            Services
          </h3>

          <ul className="space-y-3 text-sm">
            <li className="hover:text-sky-400 cursor-pointer">
              Wash & Fold
            </li>
            <li className="hover:text-sky-400 cursor-pointer">
              Dry Cleaning
            </li>
            <li className="hover:text-sky-400 cursor-pointer">
              Ironing
            </li>
            <li className="hover:text-sky-400 cursor-pointer">
              Pickup & Delivery
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-6">
            Contact Us
          </h3>

          <div className="space-y-4 text-sm">

            <div className="flex items-center gap-3">
              <Phone size={18} className="text-sky-400" />
              <span>+91 93476 40227</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail size={18} className="text-sky-400" />
              <span>support@ovibelaundry.com</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-sky-400" />
              <span>Karmanghat, Hyderabad, India</span>
            </div>

          </div>

          {/* Newsletter */}
          <div className="mt-6">
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />

            <button className="w-full mt-3 py-2 rounded-lg bg-gradient-to-r from-sky-500 to-blue-700 text-white font-semibold hover:shadow-lg transition">
              Subscribe
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 mt-16 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} O-Vibe Laundry. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
