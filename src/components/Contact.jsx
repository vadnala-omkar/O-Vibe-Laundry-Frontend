import { Phone, Mail, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Contact Us
          </h2>
          <p className="text-gray-500 mt-3">
            Have questions or need assistance? We’re here to help.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left — Contact Info */}
          <div className="space-y-8">

            {/* Phone */}
            <div className="flex items-start gap-4 bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition">
              
              <div className="bg-gradient-to-r from-sky-500 to-blue-700 text-white p-3 rounded-xl">
                <Phone size={22} />
              </div>

              <div>
                <h4 className="font-semibold text-gray-800">
                  Call Us
                </h4>
                <p className="text-gray-500 text-sm mt-1">
                  +91 93476 40224
                </p>
              </div>

            </div>

            {/* Email */}
            <div className="flex items-start gap-4 bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition">
              
              <div className="bg-gradient-to-r from-sky-500 to-blue-700 text-white p-3 rounded-xl">
                <Mail size={22} />
              </div>

              <div>
                <h4 className="font-semibold text-gray-800">
                  Email Us
                </h4>
                <p className="text-gray-500 text-sm mt-1">
                  support@ovibelaundry.com
                </p>
              </div>

            </div>

            {/* Location */}
            <div className="flex items-start gap-4 bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition">
              
              <div className="bg-gradient-to-r from-sky-500 to-blue-700 text-white p-3 rounded-xl">
                <MapPin size={22} />
              </div>

              <div>
                <h4 className="font-semibold text-gray-800">
                  Visit our Shop
                </h4>
                <p className="text-gray-500 text-sm mt-1">
                  Karmanghat, Hyderabad, Telangana, India
                </p>
              </div>

            </div>

          </div>

          {/* Right — Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-md">

            <form className="space-y-6">

              {/* Name */}
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full mt-2 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full mt-2 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              {/* Message */}
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="Write your message..."
                  className="w-full mt-2 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-sky-500 outline-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-gradient-to-r from-sky-500 to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
