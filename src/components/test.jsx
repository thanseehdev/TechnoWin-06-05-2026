import { useState } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

const products = [
  {
    id: 1,
    name: "Sliding uPVC Doors",
    subtitle: "Modern space-saving doors for balconies and compact areas",
    image: "/products/slidingD.png",
    badge: "Most Popular",
    description:
      "A smooth horizontal sliding system designed for apartments, balconies, patios, and spaces where swing clearance is limited.",
    features: [
      "Space-saving track-based movement",
      "Large glass area for natural light",
      "Optional mosquito mesh integration",
      "Smooth rollers for easy operation",
      "Weather-sealed frame for Kerala climate"
    ],
    idealFor: ["Apartments", "Balconies", "Compact Homes"],
    best: "Best for balconies, flats, and compact spaces"
  },
  {
    id: 2,
    name: "Casement uPVC Doors",
    subtitle: "Strong openable doors with excellent sealing and security",
    image: "/products/casementD.png",
    badge: "High Security",
    description:
      "Classic inward or outward openable uPVC doors with strong hinges, tight sealing, and reliable everyday performance.",
    features: [
      "Inward or outward opening option",
      "Multi-point locking system",
      "Excellent sound and dust sealing",
      "Strong hinges for long-term durability",
      "Ideal for rooms, offices, and utility spaces"
    ],
    idealFor: ["Rooms", "Offices", "Utility Areas"],
    best: "Best for security, privacy, and durability"
  },
  {
    id: 3,
    name: "French uPVC Doors",
    subtitle: "Elegant double-door design for wide openings",
    image: "/products/frenchD.png",
    badge: "Elegant Choice",
    description:
      "A premium double-shutter door system that creates a wide opening while adding a classic architectural look.",
    features: [
      "Double-door opening design",
      "Wide access with premium appearance",
      "Excellent ventilation and daylight",
      "Suitable for garden and balcony entries",
      "Luxury look with practical performance"
    ],
    idealFor: ["Villas", "Gardens", "Balconies"],
    best: "Best for premium homes and wide openings"
  },
  {
    id: 4,
    name: "Lift & Slide Doors",
    subtitle: "Luxury sliding system for large glass panels",
    image: "/products/lift&slideD.png",
    badge: "Premium Range",
    description:
      "A high-end sliding system engineered for large openings, heavy glass panels, smooth movement, and superior sealing.",
    features: [
      "Premium lift-and-slide mechanism",
      "Handles large and heavy glass shutters",
      "Smooth operation with minimal effort",
      "Excellent insulation and sealing",
      "Perfect for luxury villas and resorts"
    ],
    idealFor: ["Luxury Villas", "Resorts", "Large Openings"],
    best: "Best for luxury projects and panoramic openings"
  },
  {
    id: 5,
    name: "Fold & Slide Doors",
    subtitle: "Maximum opening with seamless indoor-outdoor flow",
    image: "/products/fold&slideD.png",
    badge: "Wide Opening",
    description:
      "Multiple panels fold neatly to one side, opening almost the full width and creating a clean connection between indoor and outdoor spaces.",
    features: [
      "Multiple folding panels",
      "Almost full-width opening",
      "Creates indoor-outdoor continuity",
      "Ideal for party areas and sit-outs",
      "Premium architectural appearance"
    ],
    idealFor: ["Sit-outs", "Patios", "Party Areas"],
    best: "Best for maximum opening space"
  },
  {
    id: 6,
    name: "Sliding & Folding Hybrid",
    subtitle: "Custom flexible system for special architectural needs",
    image: "/products/sliding&foldingD.png",
    badge: "Custom Design",
    description:
      "A flexible combination system designed for projects that need both sliding convenience and folding functionality.",
    features: [
      "Sliding and folding movement combined",
      "Custom-made for site requirements",
      "Flexible opening possibilities",
      "Suitable for complex layouts",
      "Premium solution for unique projects"
    ],
    idealFor: ["Custom Projects", "Commercial Spaces", "Premium Homes"],
    best: "Best for customized architectural projects"
  },
  {
    id: 7,
    name: "Entrance uPVC Doors",
    subtitle: "Strong, stylish, and weather-resistant entrance doors",
    image: "/products/entranceD.png",
    badge: "Entrance Ready",
    description:
      "A durable uPVC panel door solution designed for entrance areas, internal spaces, and weather-exposed locations.",
    features: [
      "Solid panel or decorative design",
      "Weather-resistant uPVC profile",
      "Secure locking options",
      "Low maintenance and easy cleaning",
      "Available in multiple finishes"
    ],
    idealFor: ["Main Entrance", "Interior Doors", "Commercial Use"],
    best: "Best for secure and stylish entrances"
  }
];

const colors = [
  { name: "Classic White", value: "#ffffff" },
  { name: "Golden Oak", value: "#B68D40" },
  { name: "Walnut Brown", value: "#8C6239" },
  { name: "Graphite Grey", value: "#222222" },
  { name: "Matte Black", value: "#000000" }
];

export default function ProductPage() {
  const [selected, setSelected] = useState(products[0]);
  const [activeColor, setActiveColor] = useState(colors[0]);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F8FAFC] text-[#111827] font-nunito pt-28">
        {/* HEADER */}
        <section className="px-5 md:px-10 lg:px-16 py-10 border-b border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-[#B68D40]">
                  Product Catalogue
                </p>

                <h1 className="mt-3 text-4xl md:text-5xl font-extrabold tracking-tight text-slate-950">
                  uPVC Door Systems
                </h1>

                <p className="mt-4 max-w-2xl text-slate-500 text-base md:text-lg leading-relaxed">
                  Professional uPVC door solutions for homes, villas,
                  apartments, commercial buildings and premium architectural
                  projects.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button className="rounded-lg bg-slate-950 px-6 py-3 text-white font-bold hover:bg-slate-800 transition">
                  Get Quote
                </button>

                <button className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-slate-900 font-bold hover:bg-slate-50 transition">
                  Book Site Visit
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* MAIN CONTENT */}
        <section className="px-5 md:px-10 lg:px-16 py-10">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[300px_1fr] gap-8">
            
            {/* LEFT SIDEBAR */}
            <aside className="bg-white border border-slate-200 rounded-2xl p-4 h-fit lg:sticky lg:top-28 shadow-sm">
              <div className="px-2 pb-4">
                <h2 className="text-lg font-extrabold text-slate-950">
                  Door Types
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Select a category
                </p>
              </div>

              <div className="space-y-2">
                {products.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => setSelected(product)}
                    className={`w-full rounded-xl p-3 text-left flex items-center gap-3 transition ${
                      selected.id === product.id
                        ? "bg-slate-950 text-white"
                        : "bg-white hover:bg-slate-100 text-slate-800"
                    }`}
                  >
                    <div
                      className={`w-14 h-14 rounded-lg flex items-center justify-center shrink-0 ${
                        selected.id === product.id
                          ? "bg-white/10"
                          : "bg-slate-100"
                      }`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-11 object-contain"
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="font-bold text-sm leading-tight">
                        {product.name}
                      </p>
                      <p
                        className={`text-xs mt-1 line-clamp-1 ${
                          selected.id === product.id
                            ? "text-white/55"
                            : "text-slate-500"
                        }`}
                      >
                        {product.badge}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </aside>

            {/* RIGHT CONTENT */}
            <div className="space-y-8">
              
              {/* PRODUCT OVERVIEW */}
              <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                <div className="grid lg:grid-cols-[1fr_1.05fr]">
                  
                  {/* IMAGE AREA */}
                  <div className="bg-slate-100 min-h-[420px] flex items-center justify-center p-8 relative">
                    <span className="absolute top-5 left-5 rounded-full bg-white border border-slate-200 px-4 py-2 text-sm font-bold text-slate-700 shadow-sm">
                      {selected.badge}
                    </span>

                    <img
                      src={selected.image}
                      alt={selected.name}
                      className="max-h-[350px] w-full object-contain transition-all duration-500"
                      style={{
                        filter: "drop-shadow(0 24px 32px rgba(15,23,42,0.18))"
                      }}
                    />
                  </div>

                  {/* TEXT AREA */}
                  <div className="p-6 md:p-8 lg:p-10">
                    <p className="text-sm font-bold text-[#B68D40] uppercase tracking-widest">
                      Selected Product
                    </p>

                    <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-slate-950">
                      {selected.name}
                    </h2>

                    <p className="mt-3 text-lg text-slate-500 leading-relaxed">
                      {selected.subtitle}
                    </p>

                    <p className="mt-6 text-slate-600 leading-relaxed">
                      {selected.description}
                    </p>

                    <div className="mt-7 rounded-xl bg-[#F8FAFC] border border-slate-200 p-5">
                      <p className="text-sm font-bold text-slate-500">
                        Recommended Use
                      </p>
                      <p className="text-xl font-extrabold text-slate-950 mt-1">
                        {selected.best}
                      </p>
                    </div>

                    <div className="mt-7">
                      <p className="text-sm font-bold text-slate-700 mb-3">
                        Available Finish
                      </p>

                      <div className="flex flex-wrap gap-3">
                        {colors.map((color) => (
                          <button
                            key={color.name}
                            onClick={() => setActiveColor(color)}
                            className={`flex items-center gap-2 rounded-lg border px-3 py-2 transition ${
                              activeColor.value === color.value
                                ? "border-slate-950 bg-slate-950 text-white"
                                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            <span
                              className="h-5 w-5 rounded-full border border-slate-300"
                              style={{ backgroundColor: color.value }}
                            />
                            <span className="text-sm font-bold">
                              {color.name}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-8">
                      <button className="rounded-lg bg-[#B68D40] text-white py-3 font-extrabold hover:bg-[#9f7933] transition">
                        Enquire Now
                      </button>

                      <button className="rounded-lg border border-slate-300 text-slate-900 py-3 font-extrabold hover:bg-slate-50 transition">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* DETAILS GRID */}
              <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8">
                
                {/* FEATURES */}
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 md:p-8">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-2xl font-extrabold text-slate-950">
                        Key Features
                      </h3>
                      <p className="text-slate-500 text-sm mt-1">
                        Main specifications and product advantages.
                      </p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {selected.features.map((feature, index) => (
                      <div
                        key={index}
                        className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                      >
                        <div className="h-8 w-8 rounded-lg bg-slate-950 text-white flex items-center justify-center font-extrabold text-sm mb-4">
                          {index + 1}
                        </div>

                        <p className="text-slate-700 font-semibold leading-relaxed">
                          {feature}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* IDEAL FOR */}
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 md:p-8">
                  <h3 className="text-2xl font-extrabold text-slate-950">
                    Ideal For
                  </h3>

                  <p className="text-slate-500 text-sm mt-1 mb-6">
                    Recommended spaces for this door type.
                  </p>

                  <div className="space-y-3">
                    {selected.idealFor.map((item) => (
                      <div
                        key={item}
                        className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                      >
                        <p className="font-extrabold text-slate-950">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 rounded-xl bg-slate-950 p-5 text-white">
                    <p className="text-sm text-white/60">
                      Need professional assistance?
                    </p>
                    <p className="text-xl font-extrabold mt-1">
                      Get expert product guidance.
                    </p>

                    <button className="mt-5 w-full rounded-lg bg-white text-slate-950 py-3 font-extrabold hover:bg-slate-100 transition">
                      Contact Expert
                    </button>
                  </div>
                </div>
              </div>

              {/* USP CARDS */}
              <div className="grid md:grid-cols-3 gap-5">
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
                  <h4 className="text-lg font-extrabold text-slate-950">
                    Weather Resistant
                  </h4>
                  <p className="text-slate-500 text-sm leading-relaxed mt-2">
                    Suitable for humidity, rain, coastal air and dust-heavy
                    environments.
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
                  <h4 className="text-lg font-extrabold text-slate-950">
                    Low Maintenance
                  </h4>
                  <p className="text-slate-500 text-sm leading-relaxed mt-2">
                    Easy to clean, long-lasting and resistant to regular wear.
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
                  <h4 className="text-lg font-extrabold text-slate-950">
                    Secure Hardware
                  </h4>
                  <p className="text-slate-500 text-sm leading-relaxed mt-2">
                    Built with strong profiles, reliable fittings and locking
                    options.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}



import { useState } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

const products = [
  {
    id: 1,
    name: "Sliding uPVC Doors",
    subtitle: "Modern space-saving doors for balconies and compact areas",
    image: "/products/slidingD.png",
    badge: "Most Popular",
    description:
      "A smooth horizontal sliding system designed for apartments, balconies, patios, and spaces where swing clearance is limited.",
    features: [
      "Space-saving track-based movement",
      "Large glass area for natural light",
      "Optional mosquito mesh integration",
      "Smooth rollers for easy operation",
      "Weather-sealed frame for Kerala climate"
    ],
    idealFor: ["Apartments", "Balconies", "Compact Homes"],
    best: "Best for balconies, flats, and compact spaces"
  },
  {
    id: 2,
    name: "Casement uPVC Doors",
    subtitle: "Strong openable doors with excellent sealing and security",
    image: "/products/casementD.png",
    badge: "High Security",
    description:
      "Classic inward or outward openable uPVC doors with strong hinges, tight sealing, and reliable everyday performance.",
    features: [
      "Inward or outward opening option",
      "Multi-point locking system",
      "Excellent sound and dust sealing",
      "Strong hinges for long-term durability",
      "Ideal for rooms, offices, and utility spaces"
    ],
    idealFor: ["Rooms", "Offices", "Utility Areas"],
    best: "Best for security, privacy, and durability"
  },
  {
    id: 3,
    name: "French uPVC Doors",
    subtitle: "Elegant double-door design for wide openings",
    image: "/products/frenchD.png",
    badge: "Elegant Choice",
    description:
      "A premium double-shutter door system that creates a wide opening while adding a classic architectural look.",
    features: [
      "Double-door opening design",
      "Wide access with premium appearance",
      "Excellent ventilation and daylight",
      "Suitable for garden and balcony entries",
      "Luxury look with practical performance"
    ],
    idealFor: ["Villas", "Gardens", "Balconies"],
    best: "Best for premium homes and wide openings"
  },
  {
    id: 4,
    name: "Lift & Slide Doors",
    subtitle: "Luxury sliding system for large glass panels",
    image: "/products/lift&slideD.png",
    badge: "Premium Range",
    description:
      "A high-end sliding system engineered for large openings, heavy glass panels, smooth movement, and superior sealing.",
    features: [
      "Premium lift-and-slide mechanism",
      "Handles large and heavy glass shutters",
      "Smooth operation with minimal effort",
      "Excellent insulation and sealing",
      "Perfect for luxury villas and resorts"
    ],
    idealFor: ["Luxury Villas", "Resorts", "Large Openings"],
    best: "Best for luxury projects and panoramic openings"
  },
  {
    id: 5,
    name: "Fold & Slide Doors",
    subtitle: "Maximum opening with seamless indoor-outdoor flow",
    image: "/products/fold&slideD.png",
    badge: "Wide Opening",
    description:
      "Multiple panels fold neatly to one side, opening almost the full width and creating a clean connection between indoor and outdoor spaces.",
    features: [
      "Multiple folding panels",
      "Almost full-width opening",
      "Creates indoor-outdoor continuity",
      "Ideal for party areas and sit-outs",
      "Premium architectural appearance"
    ],
    idealFor: ["Sit-outs", "Patios", "Party Areas"],
    best: "Best for maximum opening space"
  },
  {
    id: 6,
    name: "Sliding & Folding Hybrid",
    subtitle: "Custom flexible system for special architectural needs",
    image: "/products/sliding&foldingD.png",
    badge: "Custom Design",
    description:
      "A flexible combination system designed for projects that need both sliding convenience and folding functionality.",
    features: [
      "Sliding and folding movement combined",
      "Custom-made for site requirements",
      "Flexible opening possibilities",
      "Suitable for complex layouts",
      "Premium solution for unique projects"
    ],
    idealFor: ["Custom Projects", "Commercial Spaces", "Premium Homes"],
    best: "Best for customized architectural projects"
  },
  {
    id: 7,
    name: "Entrance uPVC Doors",
    subtitle: "Strong, stylish, and weather-resistant entrance doors",
    image: "/products/entranceD.png",
    badge: "Entrance Ready",
    description:
      "A durable uPVC panel door solution designed for entrance areas, internal spaces, and weather-exposed locations.",
    features: [
      "Solid panel or decorative design",
      "Weather-resistant uPVC profile",
      "Secure locking options",
      "Low maintenance and easy cleaning",
      "Available in multiple finishes"
    ],
    idealFor: ["Main Entrance", "Interior Doors", "Commercial Use"],
    best: "Best for secure and stylish entrances"
  }
];

const colors = [
  { name: "Classic White", value: "#ffffff" },
  { name: "Golden Oak", value: "#B68D40" },
  { name: "Walnut Brown", value: "#8C6239" },
  { name: "Graphite Grey", value: "#222222" },
  { name: "Matte Black", value: "#000000" }
];

export default function ProductPage() {
  const [selected, setSelected] = useState(products[0]);
  const [activeColor, setActiveColor] = useState(colors[0]);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F7F7F5] text-[#1A1A1A] font-nunito pt-28">
        {/* TOP TITLE */}
        <section className="px-5 md:px-10 lg:px-16 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 border-b border-black/10 pb-8">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#9A6B28]">
                  Products
                </p>

                <h1 className="mt-3 text-4xl md:text-5xl font-black tracking-tight">
                  uPVC Door Collection
                </h1>

                <p className="mt-3 max-w-2xl text-gray-500 text-base leading-relaxed">
                  Clean, durable and weather-resistant door systems for modern
                  homes, apartments, villas and commercial spaces.
                </p>
              </div>

              <button className="w-fit rounded-full bg-black px-7 py-3 text-white font-extrabold hover:bg-gray-800 transition">
                Request Quote
              </button>
            </div>
          </div>
        </section>

        {/* MAIN AREA */}
        <section className="px-5 md:px-10 lg:px-16 py-8">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[320px_1fr] gap-7">
            
            {/* LEFT MENU */}
            <aside className="rounded-3xl bg-white border border-black/10 p-4 h-fit lg:sticky lg:top-28">
              <div className="px-2 py-3">
                <h2 className="font-black text-xl">Door Types</h2>
                <p className="text-sm text-gray-500 mt-1">
                  Browse all models
                </p>
              </div>

              <div className="mt-3 space-y-2">
                {products.map((product, index) => (
                  <button
                    key={product.id}
                    onClick={() => setSelected(product)}
                    className={`w-full rounded-2xl px-4 py-4 text-left transition flex items-center gap-4 ${
                      selected.id === product.id
                        ? "bg-black text-white"
                        : "bg-[#F7F7F5] hover:bg-[#eeeeea]"
                    }`}
                  >
                    <span
                      className={`h-9 w-9 rounded-full flex items-center justify-center text-sm font-black shrink-0 ${
                        selected.id === product.id
                          ? "bg-white text-black"
                          : "bg-white text-gray-700"
                      }`}
                    >
                      {index + 1}
                    </span>

                    <div>
                      <p className="font-extrabold leading-tight">
                        {product.name}
                      </p>
                      <p
                        className={`text-xs mt-1 ${
                          selected.id === product.id
                            ? "text-white/55"
                            : "text-gray-500"
                        }`}
                      >
                        {product.badge}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </aside>

            {/* RIGHT PRODUCT */}
            <div className="space-y-7">
              <div className="rounded-3xl bg-white border border-black/10 overflow-hidden">
                <div className="grid xl:grid-cols-[0.95fr_1.05fr]">
                  
                  {/* IMAGE */}
                  <div className="bg-[#EFEFEB] min-h-[430px] p-8 flex items-center justify-center">
                    <img
                      src={selected.image}
                      alt={selected.name}
                      className="max-h-[360px] w-full object-contain transition-all duration-500"
                      style={{
                        filter: "drop-shadow(0 20px 28px rgba(0,0,0,0.12))"
                      }}
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="p-6 md:p-10">
                    <div className="flex flex-wrap items-center gap-3 mb-5">
                      <span className="rounded-full bg-[#F2E7D4] px-4 py-2 text-sm font-extrabold text-[#9A6B28]">
                        {selected.badge}
                      </span>

                      <span className="rounded-full bg-gray-100 px-4 py-2 text-sm font-bold text-gray-600">
                        {activeColor.name}
                      </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-black tracking-tight">
                      {selected.name}
                    </h2>

                    <p className="mt-3 text-lg text-gray-500 leading-relaxed">
                      {selected.subtitle}
                    </p>

                    <p className="mt-6 text-gray-600 leading-relaxed">
                      {selected.description}
                    </p>

                    <div className="mt-7 rounded-2xl bg-[#F7F7F5] border border-black/10 p-5">
                      <p className="text-xs uppercase tracking-widest text-gray-500 font-bold">
                        Best For
                      </p>
                      <p className="mt-1 text-xl font-black">
                        {selected.best}
                      </p>
                    </div>

                    <div className="mt-7">
                      <p className="text-sm font-black mb-3">
                        Choose Finish
                      </p>

                      <div className="flex flex-wrap gap-3">
                        {colors.map((color) => (
                          <button
                            key={color.name}
                            onClick={() => setActiveColor(color)}
                            title={color.name}
                            className={`h-11 w-11 rounded-full border transition ${
                              activeColor.value === color.value
                                ? "border-black ring-4 ring-black/10 scale-105"
                                : "border-black/15"
                            }`}
                            style={{ backgroundColor: color.value }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col sm:flex-row gap-3">
                      <button className="rounded-full bg-black px-7 py-3 text-white font-extrabold hover:bg-gray-800 transition">
                        Get Quote
                      </button>

                      <button className="rounded-full border border-black/15 bg-white px-7 py-3 font-extrabold hover:bg-gray-50 transition">
                        Book Site Visit
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* QUICK INFO */}
              <div className="grid md:grid-cols-2 gap-7">
                <div className="rounded-3xl bg-white border border-black/10 p-6 md:p-8">
                  <h3 className="text-2xl font-black">Features</h3>

                  <div className="mt-6 space-y-4">
                    {selected.features.map((feature, index) => (
                      <div key={index} className="flex gap-3 items-start">
                        <span className="mt-1 h-2.5 w-2.5 rounded-full bg-black shrink-0" />
                        <p className="font-semibold text-gray-600">
                          {feature}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl bg-white border border-black/10 p-6 md:p-8">
                  <h3 className="text-2xl font-black">Ideal For</h3>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {selected.idealFor.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-[#F7F7F5] border border-black/10 px-5 py-3 text-sm font-bold"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 rounded-2xl bg-black p-6 text-white">
                    <p className="text-xl font-black">
                      Need help choosing the right model?
                    </p>
                    <p className="mt-2 text-white/55 text-sm">
                      Our team can suggest the best door system based on your
                      space and usage.
                    </p>
                  </div>
                </div>
              </div>

              {/* SMALL USP */}
              <div className="grid md:grid-cols-3 gap-4">
                <div className="rounded-2xl bg-white border border-black/10 p-5">
                  <h4 className="font-black">Weather Ready</h4>
                  <p className="text-sm text-gray-500 mt-2">
                    Suitable for Kerala rain, humidity and dust.
                  </p>
                </div>

                <div className="rounded-2xl bg-white border border-black/10 p-5">
                  <h4 className="font-black">Low Maintenance</h4>
                  <p className="text-sm text-gray-500 mt-2">
                    Easy to clean and built for long-term use.
                  </p>
                </div>

                <div className="rounded-2xl bg-white border border-black/10 p-5">
                  <h4 className="font-black">Premium Finish</h4>
                  <p className="text-sm text-gray-500 mt-2">
                    Multiple finishes for interiors and exteriors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}



import { useState } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

const products = [
  {
    id: 1,
    name: "Sliding uPVC Doors",
    subtitle: "Modern space-saving doors for balconies and compact areas",
    image: "/products/slidingD.png",
    badge: "Most Popular",
    description:
      "A smooth horizontal sliding system designed for apartments, balconies, patios, and spaces where swing clearance is limited.",
    features: [
      "Space-saving track-based movement",
      "Large glass area for natural light",
      "Optional mosquito mesh integration",
      "Smooth rollers for easy operation",
      "Weather-sealed frame for Kerala climate"
    ],
    idealFor: ["Apartments", "Balconies", "Compact Homes"],
    best: "Best for balconies, flats, and compact spaces"
  },
  {
    id: 2,
    name: "Casement uPVC Doors",
    subtitle: "Strong openable doors with excellent sealing and security",
    image: "/products/casementD.png",
    badge: "High Security",
    description:
      "Classic inward or outward openable uPVC doors with strong hinges, tight sealing, and reliable everyday performance.",
    features: [
      "Inward or outward opening option",
      "Multi-point locking system",
      "Excellent sound and dust sealing",
      "Strong hinges for long-term durability",
      "Ideal for rooms, offices, and utility spaces"
    ],
    idealFor: ["Rooms", "Offices", "Utility Areas"],
    best: "Best for security, privacy, and durability"
  },
  {
    id: 3,
    name: "French uPVC Doors",
    subtitle: "Elegant double-door design for wide openings",
    image: "/products/frenchD.png",
    badge: "Elegant Choice",
    description:
      "A premium double-shutter door system that creates a wide opening while adding a classic architectural look.",
    features: [
      "Double-door opening design",
      "Wide access with premium appearance",
      "Excellent ventilation and daylight",
      "Suitable for garden and balcony entries",
      "Luxury look with practical performance"
    ],
    idealFor: ["Villas", "Gardens", "Balconies"],
    best: "Best for premium homes and wide openings"
  },
  {
    id: 4,
    name: "Lift & Slide Doors",
    subtitle: "Luxury sliding system for large glass panels",
    image: "/products/lift&slideD.png",
    badge: "Premium Range",
    description:
      "A high-end sliding system engineered for large openings, heavy glass panels, smooth movement, and superior sealing.",
    features: [
      "Premium lift-and-slide mechanism",
      "Handles large and heavy glass shutters",
      "Smooth operation with minimal effort",
      "Excellent insulation and sealing",
      "Perfect for luxury villas and resorts"
    ],
    idealFor: ["Luxury Villas", "Resorts", "Large Openings"],
    best: "Best for luxury projects and panoramic openings"
  },
  {
    id: 5,
    name: "Fold & Slide Doors",
    subtitle: "Maximum opening with seamless indoor-outdoor flow",
    image: "/products/fold&slideD.png",
    badge: "Wide Opening",
    description:
      "Multiple panels fold neatly to one side, opening almost the full width and creating a clean connection between indoor and outdoor spaces.",
    features: [
      "Multiple folding panels",
      "Almost full-width opening",
      "Creates indoor-outdoor continuity",
      "Ideal for party areas and sit-outs",
      "Premium architectural appearance"
    ],
    idealFor: ["Sit-outs", "Patios", "Party Areas"],
    best: "Best for maximum opening space"
  },
  {
    id: 6,
    name: "Sliding & Folding Hybrid",
    subtitle: "Custom flexible system for special architectural needs",
    image: "/products/sliding&foldingD.png",
    badge: "Custom Design",
    description:
      "A flexible combination system designed for projects that need both sliding convenience and folding functionality.",
    features: [
      "Sliding and folding movement combined",
      "Custom-made for site requirements",
      "Flexible opening possibilities",
      "Suitable for complex layouts",
      "Premium solution for unique projects"
    ],
    idealFor: ["Custom Projects", "Commercial Spaces", "Premium Homes"],
    best: "Best for customized architectural projects"
  },
  {
    id: 7,
    name: "Entrance uPVC Doors",
    subtitle: "Strong, stylish, and weather-resistant entrance doors",
    image: "/products/entranceD.png",
    badge: "Entrance Ready",
    description:
      "A durable uPVC panel door solution designed for entrance areas, internal spaces, and weather-exposed locations.",
    features: [
      "Solid panel or decorative design",
      "Weather-resistant uPVC profile",
      "Secure locking options",
      "Low maintenance and easy cleaning",
      "Available in multiple finishes"
    ],
    idealFor: ["Main Entrance", "Interior Doors", "Commercial Use"],
    best: "Best for secure and stylish entrances"
  }
];

const colors = [
  { name: "Classic White", value: "#ffffff" },
  { name: "Golden Oak", value: "#B68D40" },
  { name: "Walnut Brown", value: "#8C6239" },
  { name: "Graphite Grey", value: "#222222" },
  { name: "Matte Black", value: "#000000" }
];

export default function ProductPage() {
  const [selected, setSelected] = useState(products[0]);
  const [activeColor, setActiveColor] = useState(colors[0]);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F8FAFC] text-slate-950 font-nunito pt-28">
        {/* HERO SHOWCASE */}
        <section className="px-5 md:px-10 lg:px-16 pb-8">
          <div className="max-w-7xl mx-auto">
            <div className="relative overflow-hidden rounded-[34px] bg-white border border-slate-200 shadow-sm">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(182,141,64,0.18),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(15,23,42,0.08),transparent_35%)]" />

              <div className="relative grid lg:grid-cols-[0.95fr_1.05fr] gap-6 items-center p-6 md:p-10 lg:p-12">
                {/* LEFT CONTENT */}
                <div className="order-2 lg:order-1">
                  <span className="inline-flex rounded-full bg-[#B68D40]/10 border border-[#B68D40]/20 px-4 py-2 text-xs font-black uppercase tracking-[0.25em] text-[#8C6239]">
                    {selected.badge}
                  </span>

                  <h1 className="mt-5 text-4xl md:text-6xl font-black tracking-tight leading-[1.02]">
                    {selected.name}
                  </h1>

                  <p className="mt-4 max-w-xl text-xl md:text-2xl font-extrabold text-slate-600 leading-snug">
                    {selected.subtitle}
                  </p>

                  <p className="mt-5 max-w-2xl text-slate-500 leading-relaxed">
                    {selected.description}
                  </p>

                  <div className="mt-7 rounded-3xl bg-slate-950 text-white p-5 max-w-xl">
                    <p className="text-xs font-black uppercase tracking-[0.24em] text-white/40">
                      Recommended Use
                    </p>

                    <p className="mt-2 text-xl font-black leading-snug">
                      {selected.best}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <button className="rounded-2xl bg-[#B68D40] px-7 py-4 text-white font-black hover:bg-[#9f7932] transition">
                      Get Quote
                    </button>

                    <button className="rounded-2xl border border-slate-300 bg-white px-7 py-4 text-slate-950 font-black hover:bg-slate-50 transition">
                      Book Site Visit
                    </button>
                  </div>
                </div>

                {/* RIGHT IMAGE */}
                <div className="order-1 lg:order-2">
                  <div className="relative min-h-[430px] rounded-[30px] bg-gradient-to-br from-slate-100 via-white to-[#F1E7D6] flex items-center justify-center p-8 overflow-hidden">
                    <div className="absolute top-8 right-8 rounded-full bg-white/70 backdrop-blur border border-white px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-slate-500">
                      uPVC System
                    </div>

                    <div className="absolute bottom-10 h-28 w-[72%] rounded-full bg-slate-900/10 blur-3xl" />

                    <img
                      src={selected.image}
                      alt={selected.name}
                      className="relative z-10 max-h-[390px] w-full object-contain transition-all duration-500"
                      style={{
                        filter:
                          "drop-shadow(0 34px 45px rgba(15,23,42,0.22))"
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCT MINI GALLERY */}
        <section className="px-5 md:px-10 lg:px-16 pb-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">
              {products.map((product) => (
                <button
                  key={product.id}
                  onClick={() => setSelected(product)}
                  className={`group rounded-[24px] border p-3 text-left transition ${
                    selected.id === product.id
                      ? "bg-slate-950 border-slate-950 text-white shadow-lg"
                      : "bg-white border-slate-200 text-slate-950 hover:border-slate-400 hover:shadow-sm"
                  }`}
                >
                  <div
                    className={`h-28 rounded-2xl flex items-center justify-center mb-3 overflow-hidden ${
                      selected.id === product.id
                        ? "bg-white/10"
                        : "bg-slate-50"
                    }`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-h-24 w-full object-contain transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <p className="text-sm font-black leading-tight line-clamp-2">
                    {product.name}
                  </p>

                  <p
                    className={`mt-2 text-[11px] font-bold uppercase tracking-[0.16em] ${
                      selected.id === product.id
                        ? "text-[#D6B36A]"
                        : "text-[#B68D40]"
                    }`}
                  >
                    {product.badge}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* DETAILS */}
        <section className="px-5 md:px-10 lg:px-16 pb-16">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_0.8fr] gap-7">
            {/* FEATURES */}
            <div className="rounded-[32px] bg-white border border-slate-200 shadow-sm p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-7">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.25em] text-[#B68D40]">
                    Product Advantages
                  </p>

                  <h2 className="mt-2 text-3xl md:text-4xl font-black">
                    Key Features
                  </h2>
                </div>

                <p className="max-w-sm text-sm text-slate-500 leading-relaxed">
                  Practical details that help customers understand the selected
                  door system clearly.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {selected.features.map((feature, index) => (
                  <div
                    key={index}
                    className="group rounded-3xl border border-slate-200 bg-slate-50 p-5 hover:bg-white hover:shadow-sm transition"
                  >
                    <div className="flex items-start gap-4">
                      <span className="shrink-0 h-11 w-11 rounded-2xl bg-white border border-slate-200 text-slate-950 flex items-center justify-center text-sm font-black group-hover:bg-slate-950 group-hover:text-white transition">
                        {index + 1}
                      </span>

                      <p className="font-bold text-slate-700 leading-relaxed">
                        {feature}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SIDE PANEL */}
            <div className="space-y-7">
              {/* FINISH */}
              <div className="rounded-[32px] bg-white border border-slate-200 shadow-sm p-6 md:p-8">
                <p className="text-xs font-black uppercase tracking-[0.25em] text-[#B68D40]">
                  Finish Selection
                </p>

                <h3 className="mt-2 text-3xl font-black">
                  Choose Your Finish
                </h3>

                <p className="mt-3 text-slate-500 leading-relaxed">
                  Selected color:{" "}
                  <span className="font-black text-slate-950">
                    {activeColor.name}
                  </span>
                </p>

                <div className="grid grid-cols-5 gap-3 mt-6">
                  {colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setActiveColor(color)}
                      title={color.name}
                      className={`h-12 rounded-2xl border transition ${
                        activeColor.value === color.value
                          ? "border-slate-950 ring-4 ring-slate-950/10 scale-105"
                          : "border-slate-200 hover:border-slate-400"
                      }`}
                      style={{ backgroundColor: color.value }}
                    />
                  ))}
                </div>
              </div>

              {/* IDEAL FOR */}
              <div className="rounded-[32px] bg-slate-950 text-white shadow-sm p-6 md:p-8">
                <p className="text-xs font-black uppercase tracking-[0.25em] text-[#D6B36A]">
                  Ideal Applications
                </p>

                <h3 className="mt-2 text-3xl font-black">Ideal For</h3>

                <div className="mt-6 space-y-3">
                  {selected.idealFor.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl bg-white/8 border border-white/10 p-4"
                    >
                      <p className="font-black">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="rounded-[32px] bg-[#B68D40] text-white shadow-sm p-6 md:p-8">
                <h3 className="text-2xl font-black leading-tight">
                  Need help selecting the right door?
                </h3>

                <p className="mt-3 text-white/75 text-sm leading-relaxed">
                  Get expert guidance based on your space, design preference,
                  budget and usage.
                </p>

                <button className="mt-6 w-full rounded-2xl bg-white text-slate-950 py-4 font-black hover:bg-slate-100 transition">
                  Contact Expert
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}






import { useState } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

const products = [
  {
    id: 1,
    name: "Sliding uPVC Doors",
    subtitle: "Modern space-saving doors for balconies and compact areas",
    image: "/products/slidingD.png",
    badge: "Most Popular",
    description:
      "A smooth horizontal sliding system designed for apartments, balconies, patios, and spaces where swing clearance is limited.",
    features: [
      "Space-saving track-based movement",
      "Large glass area for natural light",
      "Optional mosquito mesh integration",
      "Smooth rollers for easy operation",
      "Weather-sealed frame for Kerala climate"
    ],
    idealFor: ["Apartments", "Balconies", "Compact Homes"],
    best: "Best for balconies, flats, and compact spaces"
  },
  {
    id: 2,
    name: "Casement uPVC Doors",
    subtitle: "Strong openable doors with excellent sealing and security",
    image: "/products/casementD.png",
    badge: "High Security",
    description:
      "Classic inward or outward openable uPVC doors with strong hinges, tight sealing, and reliable everyday performance.",
    features: [
      "Inward or outward opening option",
      "Multi-point locking system",
      "Excellent sound and dust sealing",
      "Strong hinges for long-term durability",
      "Ideal for rooms, offices, and utility spaces"
    ],
    idealFor: ["Rooms", "Offices", "Utility Areas"],
    best: "Best for security, privacy, and durability"
  },
  {
    id: 3,
    name: "French uPVC Doors",
    subtitle: "Elegant double-door design for wide openings",
    image: "/products/frenchD.png",
    badge: "Elegant Choice",
    description:
      "A premium double-shutter door system that creates a wide opening while adding a classic architectural look.",
    features: [
      "Double-door opening design",
      "Wide access with premium appearance",
      "Excellent ventilation and daylight",
      "Suitable for garden and balcony entries",
      "Luxury look with practical performance"
    ],
    idealFor: ["Villas", "Gardens", "Balconies"],
    best: "Best for premium homes and wide openings"
  },
  {
    id: 4,
    name: "Lift & Slide Doors",
    subtitle: "Luxury sliding system for large glass panels",
    image: "/products/lift&slideD.png",
    badge: "Premium Range",
    description:
      "A high-end sliding system engineered for large openings, heavy glass panels, smooth movement, and superior sealing.",
    features: [
      "Premium lift-and-slide mechanism",
      "Handles large and heavy glass shutters",
      "Smooth operation with minimal effort",
      "Excellent insulation and sealing",
      "Perfect for luxury villas and resorts"
    ],
    idealFor: ["Luxury Villas", "Resorts", "Large Openings"],
    best: "Best for luxury projects and panoramic openings"
  },
  {
    id: 5,
    name: "Fold & Slide Doors",
    subtitle: "Maximum opening with seamless indoor-outdoor flow",
    image: "/products/fold&slideD.png",
    badge: "Wide Opening",
    description:
      "Multiple panels fold neatly to one side, opening almost the full width and creating a clean connection between indoor and outdoor spaces.",
    features: [
      "Multiple folding panels",
      "Almost full-width opening",
      "Creates indoor-outdoor continuity",
      "Ideal for party areas and sit-outs",
      "Premium architectural appearance"
    ],
    idealFor: ["Sit-outs", "Patios", "Party Areas"],
    best: "Best for maximum opening space"
  },
  {
    id: 6,
    name: "Sliding & Folding Hybrid",
    subtitle: "Custom flexible system for special architectural needs",
    image: "/products/sliding&foldingD.png",
    badge: "Custom Design",
    description:
      "A flexible combination system designed for projects that need both sliding convenience and folding functionality.",
    features: [
      "Sliding and folding movement combined",
      "Custom-made for site requirements",
      "Flexible opening possibilities",
      "Suitable for complex layouts",
      "Premium solution for unique projects"
    ],
    idealFor: ["Custom Projects", "Commercial Spaces", "Premium Homes"],
    best: "Best for customized architectural projects"
  },
  {
    id: 7,
    name: "Entrance uPVC Doors",
    subtitle: "Strong, stylish, and weather-resistant entrance doors",
    image: "/products/entranceD.png",
    badge: "Entrance Ready",
    description:
      "A durable uPVC panel door solution designed for entrance areas, internal spaces, and weather-exposed locations.",
    features: [
      "Solid panel or decorative design",
      "Weather-resistant uPVC profile",
      "Secure locking options",
      "Low maintenance and easy cleaning",
      "Available in multiple finishes"
    ],
    idealFor: ["Main Entrance", "Interior Doors", "Commercial Use"],
    best: "Best for secure and stylish entrances"
  }
];

const colors = [
  { name: "Classic White", value: "#ffffff" },
  { name: "Golden Oak", value: "#B68D40" },
  { name: "Walnut Brown", value: "#8C6239" },
  { name: "Graphite Grey", value: "#222222" },
  { name: "Matte Black", value: "#000000" }
];

export default function ProductPage() {
  const [selected, setSelected] = useState(products[0]);
  const [activeColor, setActiveColor] = useState(colors[0]);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F6F5F1] text-slate-950 font-nunito pt-24">
        {/* TOP */}
        <section className="px-5 md:px-10 lg:px-16 py-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-[1fr_0.7fr] gap-8 items-end">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.28em] text-[#B68D40]">
                  Product Catalogue
                </p>

                <h1 className="mt-4 text-4xl md:text-6xl font-black tracking-tight leading-[1.05]">
                  Premium uPVC Door Systems
                </h1>
              </div>

              <div className="lg:text-right">
                <p className="text-slate-600 leading-relaxed">
                  Explore durable, elegant and weather-resistant door systems
                  designed for Kerala homes, villas, offices and commercial
                  projects.
                </p>

                <div className="mt-5 flex flex-wrap lg:justify-end gap-3">
                  <button className="rounded-md bg-slate-950 px-6 py-3 text-sm font-black text-white hover:bg-slate-800 transition">
                    Get Quote
                  </button>

                  <button className="rounded-md border border-slate-300 bg-white px-6 py-3 text-sm font-black text-slate-950 hover:border-slate-950 transition">
                    Site Visit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CATALOGUE */}
        <section className="px-5 md:px-10 lg:px-16 pb-16">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[320px_1fr] gap-6">
            {/* SIDEBAR */}
            <aside className="lg:sticky lg:top-28 h-fit rounded-3xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="px-4 py-4 border-b border-slate-100">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-slate-400">
                  Choose Door Type
                </p>
              </div>

              <div className="mt-2 space-y-1">
                {products.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => setSelected(product)}
                    className={`w-full rounded-2xl px-4 py-4 text-left transition ${
                      selected.id === product.id
                        ? "bg-slate-950 text-white shadow-md"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-black">{product.name}</p>
                        <p
                          className={`mt-1 text-xs ${
                            selected.id === product.id
                              ? "text-slate-300"
                              : "text-slate-400"
                          }`}
                        >
                          {product.badge}
                        </p>
                      </div>

                      <span
                        className={`text-xs font-black ${
                          selected.id === product.id
                            ? "text-[#E7C46D]"
                            : "text-slate-300"
                        }`}
                      >
                        0{product.id}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </aside>

            {/* CONTENT */}
            <div className="space-y-6">
              {/* PRODUCT HERO CARD */}
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="grid lg:grid-cols-[1fr_1fr]">
                  {/* IMAGE */}
                  <div className="relative min-h-[420px] bg-[#FBFAF7] p-8 flex items-center justify-center">
                    <div className="absolute inset-8 rounded-[2rem] border border-slate-100" />
                    <div className="absolute left-6 top-6 rounded-full bg-[#B68D40] px-4 py-2 text-xs font-black text-white">
                      {selected.badge}
                    </div>

                    <img
                      src={selected.image}
                      alt={selected.name}
                      className="relative z-10 max-h-[350px] w-full object-contain drop-shadow-2xl transition-all duration-500"
                    />
                  </div>

                  {/* INFO */}
                  <div className="p-6 md:p-8 lg:p-10 flex flex-col justify-center">
                    <p className="text-xs font-black uppercase tracking-[0.24em] text-[#B68D40]">
                      Product 0{selected.id}
                    </p>

                    <h2 className="mt-4 text-3xl md:text-5xl font-black tracking-tight leading-tight">
                      {selected.name}
                    </h2>

                    <p className="mt-4 text-lg font-extrabold text-slate-600 leading-snug">
                      {selected.subtitle}
                    </p>

                    <p className="mt-5 text-slate-600 leading-relaxed">
                      {selected.description}
                    </p>

                    <div className="mt-7 rounded-2xl bg-slate-50 p-5 border border-slate-100">
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">
                        Best Suitable For
                      </p>

                      <p className="mt-2 font-black text-slate-950 leading-snug">
                        {selected.best}
                      </p>
                    </div>

                    <div className="mt-7 flex flex-col sm:flex-row gap-3">
                      <button className="rounded-md bg-slate-950 px-6 py-3.5 text-sm font-black text-white hover:bg-slate-800 transition">
                        Enquire Now
                      </button>

                      <button className="rounded-md border border-slate-300 px-6 py-3.5 text-sm font-black text-slate-950 hover:border-slate-950 transition">
                        Book Site Visit
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* FINISH OPTIONS */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.24em] text-[#B68D40]">
                      Available Finishes
                    </p>

                    <h3 className="mt-2 text-2xl font-black">
                      {activeColor.name}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setActiveColor(color)}
                        title={color.name}
                        className={`h-11 w-11 rounded-full border transition ${
                          activeColor.value === color.value
                            ? "border-slate-950 ring-4 ring-slate-950/10 scale-105"
                            : "border-slate-300 hover:scale-105"
                        }`}
                        style={{ backgroundColor: color.value }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* FEATURES */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.24em] text-[#B68D40]">
                      Features
                    </p>

                    <h3 className="mt-2 text-2xl md:text-3xl font-black">
                      Product Highlights
                    </h3>
                  </div>

                  <p className="max-w-md text-sm text-slate-500 leading-relaxed">
                    Practical performance benefits crafted for daily use,
                    comfort and long-term reliability.
                  </p>
                </div>

                <div className="mt-7 grid md:grid-cols-2 gap-4">
                  {selected.features.map((feature, index) => (
                    <div
                      key={index}
                      className="rounded-2xl border border-slate-200 bg-[#FAFAF8] p-5"
                    >
                      <p className="text-xs font-black text-[#B68D40]">
                        0{index + 1}
                      </p>

                      <p className="mt-2 font-bold text-slate-700 leading-relaxed">
                        {feature}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* IDEAL FOR + CTA */}
              <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-6">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-[#B68D40]">
                    Ideal For
                  </p>

                  <div className="mt-5 space-y-3">
                    {selected.idealFor.map((item) => (
                      <div
                        key={item}
                        className="rounded-2xl bg-slate-50 px-5 py-4"
                      >
                        <p className="font-black text-slate-800">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl bg-slate-950 p-6 md:p-8 shadow-sm">
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-[#E7C46D]">
                    Expert Guidance
                  </p>

                  <h3 className="mt-3 text-2xl md:text-3xl font-black text-white leading-tight">
                    Not sure which uPVC door suits your project?
                  </h3>

                  <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                    Get professional guidance for product selection, measurement
                    and installation planning.
                  </p>

                  <button className="mt-7 rounded-md bg-[#B68D40] px-6 py-3.5 text-sm font-black text-white hover:bg-[#9f7932] transition">
                    Contact Expert
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}