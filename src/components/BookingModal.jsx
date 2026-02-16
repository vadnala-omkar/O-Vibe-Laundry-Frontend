// import { useState } from "react";
// import { X } from "lucide-react";

// const BookingModal = ({ isOpen, onClose }) => {
//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     address: "",
//     pieces: "",
//     services: [],
//     terms: false,
//   });

//   if (!isOpen) return null;

//   const handleCheckbox = (service) => {
//     setForm((prev) => ({
//       ...prev,
//       services: prev.services.includes(service)
//         ? prev.services.filter((s) => s !== service)
//         : [...prev.services, service],
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(form);
//     alert("Booking Submitted ✅");
//     onClose();
//   };

//   return (
//     <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">

//       {/* Modal Box */}
//       <div className="bg-white w-full max-w-lg rounded-2xl p-8 relative shadow-xl animate-fadeIn">

//         {/* Close Button */}
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 text-gray-500 hover:text-black"
//         >
//           <X />
//         </button>

//         {/* Heading */}
//         <h2 className="text-xl font-semibold mb-6">
//           Book Laundry Service
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-5">

//           {/* Name */}
//           <input
//             type="text"
//             placeholder="Name"
//             required
//             className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-sky-500"
//           />

//           {/* Phone */}
//           <div>
//             <input
//               type="tel"
//               placeholder="Phone *"
//               required
//               className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-sky-500"
//             />
//             <p className="text-sm text-gray-500 mt-1">
//               Enter exactly 10 digit phone number
//             </p>
//           </div>

//           {/* Email */}
//           <div>
//             <input
//               type="email"
//               placeholder="Email"
//               className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-sky-500"
//             />
//             <p className="text-sm text-gray-500 mt-1">
//               Optional: Enter your email address
//             </p>
//           </div>

//           {/* Address */}
//           <textarea
//             placeholder="Pickup Address"
//             required
//             rows="2"
//             className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-sky-500"
//           />

//           {/* Pieces */}
//           <div>
//             <h4 className="font-medium mb-2">
//               Number of Pieces
//             </h4>

//             <div className="flex gap-4">

//               {[
//                 "Less than 10",
//                 "10 to 20",
//                 "More than 20",
//               ].map((item) => (
//                 <label
//                   key={item}
//                   className="flex items-center gap-2"
//                 >
//                   <input
//                     type="radio"
//                     name="pieces"
//                   />
//                   {item}
//                 </label>
//               ))}

//             </div>
//           </div>

//           {/* Services */}
//           <div>
//             <h4 className="font-medium mb-2">
//               Select Service Type
//             </h4>

//             <div className="grid grid-cols-2 gap-3">

//               {[
//                 "Laundry",
//                 "Steam Iron",
//                 "Dry Cleaning",
//                 "Other",
//               ].map((service) => (
//                 <label
//                   key={service}
//                   className="flex items-center gap-2"
//                 >
//                   <input
//                     type="checkbox"
//                     onChange={() =>
//                       handleCheckbox(service)
//                     }
//                   />
//                   {service}
//                 </label>
//               ))}

//             </div>
//           </div>


//           {/* Submit */}
//           <button
//             type="submit"
//             className="w-full py-3 rounded-full bg-blue-500 text-white font-semibold hover:bg-orange-600 transition"
//           >
//             Book Free Pickup
//           </button>

//         </form>
//       </div>
//     </div>
//   );
// };

// // export default BookingModal;











// import { useState } from "react";
// import { X } from "lucide-react";

// const BookingModal = ({ isOpen, onClose }) => {
//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     address: "",
//     pieces: "",
//     services: [],
//   });

//   if (!isOpen) return null;

//   // Handle Input Change
//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   // Handle Checkbox
//   const handleCheckbox = (service) => {
//     setForm((prev) => ({
//       ...prev,
//       services: prev.services.includes(service)
//         ? prev.services.filter((s) => s !== service)
//         : [...prev.services, service],
//     }));
//   };

//   // WhatsApp Submit
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const message = `
// 🧺 *New Laundry Booking — O-Vibe Laundry*

// 👤 Name: ${form.name}
// 📞 Phone: ${form.phone}
// 📧 Email: ${form.email || "Not provided"}
// 📍 Address: ${form.address}

// 👕 Pieces: ${form.pieces}

// 🧾 Services:
// ${form.services.join(", ") || "Not selected"}

// Please confirm pickup time.
// `;

//     const encodedMessage = encodeURIComponent(message);

//     const whatsappURL = `https://wa.me/919347640227?text=${encodedMessage}`;

//     window.open(whatsappURL, "_blank");

//     onClose();
//   };

//   return (
//     <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">

//       {/* Modal Box */}
//       <div className="bg-white w-full max-w-lg rounded-2xl p-8 relative shadow-xl animate-fadeIn">

//         {/* Close Button */}
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 text-gray-500 hover:text-black"
//         >
//           <X />
//         </button>

//         {/* Heading */}
//         <h2 className="text-xl font-semibold mb-6">
//           Book Laundry Service
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-5">

//           {/* Name */}
//           <input
//             type="text"
//             name="name"
//             placeholder="Name"
//             required
//             onChange={handleChange}
//             className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-sky-500"
//           />

//           {/* Phone */}
//           <div>
//             <input
//               type="tel"
//               name="phone"
//               placeholder="Phone *"
//               required
//               onChange={handleChange}
//               className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-sky-500"
//             />
//             <p className="text-sm text-gray-500 mt-1">
//               Enter exactly 10 digit phone number
//             </p>
//           </div>

//           {/* Email */}
//           <div>
//             <input
//               type="email"
//               name="email"
//               placeholder="Email"
//               onChange={handleChange}
//               className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-sky-500"
//             />
//           </div>

//           {/* Address */}
//           <textarea
//             name="address"
//             placeholder="Pickup Address"
//             required
//             rows="2"
//             onChange={handleChange}
//             className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-sky-500"
//           />

//           {/* Pieces */}
//           <div>
//             <h4 className="font-medium mb-2">
//               Number of Pieces
//             </h4>

//             <div className="flex gap-4 flex-wrap">

//               {[
//                 "Less than 10",
//                 "10 to 20",
//                 "More than 20",
//               ].map((item) => (
//                 <label
//                   key={item}
//                   className="flex items-center gap-2"
//                 >
//                   <input
//                     type="radio"
//                     name="pieces"
//                     value={item}
//                     onChange={handleChange}
//                   />
//                   {item}
//                 </label>
//               ))}

//             </div>
//           </div>

//           {/* Services */}
//           <div>
//             <h4 className="font-medium mb-2">
//               Select Service Type
//             </h4>

//             <div className="grid grid-cols-2 gap-3">

//               {[
//                 "Laundry",
//                 "Steam Iron",
//                 "Dry Cleaning",
//                 "Other",
//               ].map((service) => (
//                 <label
//                   key={service}
//                   className="flex items-center gap-2"
//                 >
//                   <input
//                     type="checkbox"
//                     onChange={() =>
//                       handleCheckbox(service)
//                     }
//                   />
//                   {service}
//                 </label>
//               ))}

//             </div>
//           </div>

//           {/* Submit */}
//           <button
//             type="submit"
//             className="w-full py-3 rounded-full bg-blue-500 text-white font-semibold hover:bg-blue-600 transition"
//           >
//             Book Free Pickup
//           </button>

//         </form>
//       </div>
//     </div>
//   );
// };

// export default BookingModal;









import { useState } from "react";
import { X, CheckCircle } from "lucide-react";

const BookingModal = ({ isOpen, onClose }) => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    pieces: "",
    services: [],
  });

  const [successOpen, setSuccessOpen] = useState(false);
  const [orderId, setOrderId] = useState("");

  if (!isOpen) return null;

  // Generate Unique Order ID
  const generateOrderId = () => {
    const date = new Date();

    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");

    const random = Math.floor(1000 + Math.random() * 9000);

    return `OVL-${yyyy}${mm}${dd}-${random}`;
  };

  // Handle Input Change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Checkbox
  const handleCheckbox = (service) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  // Submit Booking
  const handleSubmit = (e) => {
    e.preventDefault();

    const newOrderId = generateOrderId();
    setOrderId(newOrderId);

    const message = `
🧺 *New Laundry Booking — O-Vibe Laundry*

🆔 Order ID: ${newOrderId}

👤 Name: ${form.name}
📞 Phone: ${form.phone}
📧 Email: ${form.email || "Not provided"}
📍 Address: ${form.address}

👕 Pieces: ${form.pieces}

🧾 Services:
${form.services.join(", ") || "Not selected"}

Please confirm pickup time.
`;

    const encodedMessage = encodeURIComponent(message);

    const whatsappURL = `https://wa.me/919347640227?text=${encodedMessage}`;

    window.open(whatsappURL, "_blank");

    setSuccessOpen(true);
  };

  return (
    <>
      {/* Booking Modal */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">

        <div className="bg-white w-full max-w-lg rounded-2xl p-8 relative shadow-xl">

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-black"
          >
            <X />
          </button>

          <h2 className="text-xl font-semibold mb-6">
            Book Laundry Service
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Name */}
            <input
              type="text"
              name="name"
              placeholder="Name"
              required
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
            />

            {/* Phone */}
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              required
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
            />

            {/* Email */}
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
            />

            {/* Address */}
            <textarea
              name="address"
              placeholder="Pickup Address"
              required
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
            />

            {/* Pieces */}
            <div>
              <h4 className="font-medium mb-2">
                Number of Pieces
              </h4>

              {[
                "Less than 10",
                "10 to 20",
                "More than 20",
              ].map((item) => (
                <label
                  key={item}
                  className="flex items-center gap-2"
                >
                  <input
                    type="radio"
                    name="pieces"
                    value={item}
                    onChange={handleChange}
                  />
                  {item}
                </label>
              ))}
            </div>

            {/* Services */}
            <div>
              <h4 className="font-medium mb-2">
                Select Service Type
              </h4>

              {[
                "Laundry",
                "Steam Iron",
                "Dry Cleaning",
                "Other",
              ].map((service) => (
                <label
                  key={service}
                  className="flex items-center gap-2"
                >
                  <input
                    type="checkbox"
                    onChange={() =>
                      handleCheckbox(service)
                    }
                  />
                  {service}
                </label>
              ))}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-blue-500 text-white font-semibold hover:bg-blue-600"
            >
              Book Free Pickup
            </button>

          </form>
        </div>
      </div>

      {/* Success Popup */}
      {successOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60]">

          <div className="bg-white p-10 rounded-2xl text-center shadow-xl max-w-sm">

            <CheckCircle
              size={60}
              className="text-green-500 mx-auto mb-4"
            />

            <h2 className="text-xl font-bold">
              Booking Confirmed 🎉
            </h2>

            <p className="text-gray-600 mt-3">
              Your Order ID is:
            </p>

            <div className="mt-3 font-bold text-sky-600 text-lg">
              {orderId}
            </div>

            <p className="text-sm text-gray-500 mt-4">
              We’ve also sent your booking to WhatsApp.
            </p>

            <button
              onClick={() => {
                setSuccessOpen(false);
                onClose();
              }}
              className="mt-6 px-6 py-2 bg-sky-500 text-white rounded-full"
            >
              Close
            </button>

          </div>
        </div>
      )}
    </>
  );
};

export default BookingModal;
