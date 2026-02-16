import { Shirt, Sparkles, Shield } from "lucide-react";

const pricingData = [
  {
    title: "Wash & Fold",
    icon: <Sparkles size={26} />,
    items: [
      { name: "Regular Wash", price: "₹88 / 7kg" },
      { name: "Premium Wash", price: "₹128 / 7kg" },
      { name: "Express Wash", price: "₹168 / 7kg" },
    ],
  },
  {
    title: "Dry Cleaning",
    icon: <Shield size={26} />,
    items: [
      { name: "Shirt / T-Shirt", price: "₹80" },
      { name: "Jeans", price: "₹120" },
      { name: "Jacket", price: "₹200" },
      { name: "Suit", price: "₹350" },
    ],
  },
  {
    title: "Ironing",
    icon: <Shirt size={26} />,
    items: [
      { name: "Shirt", price: "₹15" },
      { name: "Trousers", price: "₹20" },
      { name: "Saree", price: "₹40" },
      { name: "Bedsheet", price: "₹30" },
    ],
  },
];

const PricingPage = () => {
  return (
    <section className="pt-32 pb-24 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-800">
            Our Pricing Plans
          </h1>

          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Affordable laundry services designed for your daily needs.
            Transparent pricing with no hidden charges.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {pricingData.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
            >

              {/* Header */}
              <div className="bg-gradient-to-r from-sky-500 to-blue-700 text-white p-6 text-center">

                <div className="flex justify-center mb-3">
                  {category.icon}
                </div>

                <h2 className="text-xl font-semibold">
                  {category.title}
                </h2>
              </div>

              {/* Pricing List */}
              <div className="p-6 space-y-4">

                {category.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex justify-between border-b pb-2 text-gray-700"
                  >
                    <span>{item.name}</span>
                    <span className="font-semibold text-sky-600">
                      {item.price}
                    </span>
                  </div>
                ))}

              </div>

              {/* CTA */}
              <div className="p-6 pt-0">
                <button className="w-full py-3 rounded-full bg-gradient-to-r from-sky-500 to-blue-700 text-white font-semibold shadow hover:shadow-lg hover:scale-[1.02] transition">
                  Book Now
                </button>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default PricingPage;
