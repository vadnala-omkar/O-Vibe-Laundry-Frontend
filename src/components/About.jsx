import aboutImg from "../assets/about-laundry.jpg";

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left — Image */}
        <div className="relative">
          <img
            src={aboutImg}
            alt="About O-Vibe Laundry"
            className="rounded-3xl shadow-lg"
          />

          {/* Floating Badge */}
          <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-sky-500 to-blue-700 text-white px-6 py-3 rounded-xl shadow-lg">
            5+ Years Experience
          </div>
        </div>

        {/* Right — Content */}
        <div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            About <span className="text-sky-600">O-Vibe Laundry</span>
          </h2>

          {/* Description */}
          <p className="text-gray-500 mt-6 leading-relaxed">
            At O-Vibe Laundry, we believe clean clothes bring confidence and
            comfort to everyday life. Our mission is to provide premium laundry
            services with convenience, care, and cutting-edge hygiene standards.
          </p>

          <p className="text-gray-500 mt-4 leading-relaxed">
            From doorstep pickup to professional cleaning and on-time delivery,
            we handle everything so you can focus on what matters most.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-10">

            <div className="text-center">
              <h3 className="text-2xl font-bold text-sky-600">10K+</h3>
              <p className="text-gray-500 text-sm">Orders Completed</p>
            </div>

            <div className="text-center">
              <h3 className="text-2xl font-bold text-sky-600">500+</h3>
              <p className="text-gray-500 text-sm">Happy Customers</p>
            </div>

            <div className="text-center">
              <h3 className="text-2xl font-bold text-sky-600">4.9★</h3>
              <p className="text-gray-500 text-sm">Customer Rating</p>
            </div>

          </div>

          {/* CTA Button */}
          <button className="mt-10 px-6 py-3 rounded-full bg-gradient-to-r from-sky-500 to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
            Learn More
          </button>

        </div>

      </div>
    </section>
  );
};

export default About;
