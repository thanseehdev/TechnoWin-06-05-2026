import { useState } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";
import FloatingButtons from "../components/FloatingButtons"
import { HashLink } from "react-router-hash-link";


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

      <main className="min-h-screen bg-white dark:bg-[#0a0a0a] text-slate-900 dark:text-white font-nunito ">
        {/* HEADER */}
        <section className="px-5 md:px-10 lg:px-16 py-10 border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_0.7fr] gap-6 items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B68D40]">
                Product Catalogue
              </p>

              <h1 className="mt-3 text-3xl md:text-5xl font-black tracking-tight">
                Premium uPVC Door Systems
              </h1>
            </div>

            <div className="lg:text-right">
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Explore durable, elegant and weather-resistant door systems for
                homes, villas, offices and commercial projects.
              </p>

              <div className="mt-5 flex flex-wrap lg:justify-end gap-3">
                <button className="rounded-md bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800 transition">
                  Get Quote
                </button>

                <button className="rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-transparent px-5 py-3 text-sm font-bold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-900 transition">
                  Site Visit
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* CATALOGUE */}
        <section className="px-5 md:px-10 lg:px-16 py-10">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[300px_1fr] gap-6">
            {/* SIDEBAR */}
            <aside className="lg:sticky lg:top-28 h-fit border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111111]">
              <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                  Door Types
                </p>
              </div>

              <div>
                {products.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => setSelected(product)}
                    className={`w-full border-b border-slate-200 dark:border-slate-800 px-5 py-4 text-left transition last:border-b-0 ${selected.id === product.id
                      ? "bg-slate-900 dark:bg-white dark:text-slate-900 text-white"
                      : "bg-white dark:bg-[#111111] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
                      }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-bold">{product.name}</p>
                        <p
                          className={`mt-1 text-xs ${selected.id === product.id
                            ? "text-slate-300"
                            : "text-slate-500"
                            }`}
                        >
                          {product.badge}
                        </p>
                      </div>

                      <span
                        className={`text-xs font-bold ${selected.id === product.id
                          ? "text-[#E7C46D]"
                          : "text-slate-400"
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
              <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111111]">
                <div className="grid lg:grid-cols-[1fr_1fr]">
                  {/* IMAGE */}
                  <div className="relative h-[320px] md:h-[380px] w-full bg-slate-50 dark:bg-[#1a1a1a] p-6 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800">

                    <div className="absolute left-5 top-5 bg-[#B68D40] px-3 py-1.5 text-xs font-bold text-white">
                      {selected.badge}
                    </div>

                    <div className="h-full w-full flex items-center justify-center overflow-hidden">
                      <img
                        src={selected.image}
                        alt={selected.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                  </div>

                  {/* INFO */}
                  <div className="p-6 md:p-8 lg:p-10 flex flex-col justify-center">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B68D40]">
                      Product 0{selected.id}
                    </p>

                    <h2 className="mt-4 text-3xl md:text-4xl font-black tracking-tight leading-tight">
                      {selected.name}
                    </h2>

                    <p className="mt-4 text-lg font-bold text-slate-600 dark:text-slate-300 leading-snug">
                      {selected.subtitle}
                    </p>

                    <p className="mt-5 text-slate-600 dark:text-slate-400 leading-relaxed">
                      {selected.description}
                    </p>

                    <div className="mt-6 border-l-4 border-[#B68D40] bg-slate-50 dark:bg-[#1a1a1a] px-5 py-4">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                        Best Suitable For
                      </p>

                      <p className="mt-2 font-black text-slate-900 dark:text-white leading-snug">
                        {selected.best}
                      </p>
                    </div>

                    <div className="mt-7 flex flex-col sm:flex-row gap-3">
                      <button className="rounded-md bg-slate-900 dark:bg-white dark:text-slate-900 px-6 py-3 text-sm font-bold text-white hover:bg-slate-800 dark:hover:bg-slate-200 transition">
                        Enquire Now
                      </button>
                      <HashLink smooth to="/#contact">
                        <button className="rounded-md border border-slate-300 dark:border-slate-700 px-6 py-3 text-sm font-bold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-900 transition">
                          Book Site Visit
                        </button>
                      </HashLink>
                    </div>
                  </div>
                </div>
              </div>

              {/* FINISH OPTIONS */}
              <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111111] p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B68D40]">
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
                        className={`h-10 w-10 rounded-full border transition ${activeColor.value === color.value
                          ? "border-slate-900 dark:border-white ring-2 ring-slate-900/20 dark:ring-white/20"
                          : "border-slate-300 dark:border-slate-700"
                          }`}
                        style={{ backgroundColor: color.value }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* FEATURES */}
              <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111111] p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B68D40]">
                      Features
                    </p>

                    <h3 className="mt-2 text-2xl md:text-3xl font-black">
                      Product Highlights
                    </h3>
                  </div>

                  <p className="max-w-md text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    Practical performance benefits crafted for daily use,
                    comfort and long-term reliability.
                  </p>
                </div>

                <div className="mt-6 grid md:grid-cols-2 gap-4">
                  {selected.features.map((feature, index) => (
                    <div
                      key={index}
                      className="border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1a1a1a] p-5"
                    >
                      <p className="text-xs font-bold text-[#B68D40]">
                        0{index + 1}
                      </p>

                      <p className="mt-2 font-semibold text-slate-700 dark:text-slate-300 leading-relaxed">
                        {feature}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* IDEAL FOR + CTA */}
              <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-6">
                <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111111] p-6 md:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B68D40]">
                    Ideal For
                  </p>

                  <div className="mt-5 space-y-3">
                    {selected.idealFor.map((item) => (
                      <div
                        key={item}
                        className="border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1a1a1a] px-5 py-4"
                      >
                        <p className="font-bold text-slate-800 dark:text-slate-200">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border border-slate-900 bg-slate-900 p-6 md:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E7C46D]">
                    Expert Guidance
                  </p>

                  <h3 className="mt-3 text-2xl md:text-3xl font-black text-white leading-tight">
                    Not sure which uPVC door suits your project?
                  </h3>

                  <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                    Get professional guidance for product selection, measurement
                    and installation planning.
                  </p>

                  <HashLink smooth to="/#contact">
                    <button className="mt-7 rounded-md bg-[#B68D40] px-6 py-3 text-sm font-bold text-white hover:bg-[#9f7932] transition">
                      Contact Expert
                    </button>
                  </HashLink>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingButtons />
    </>
  );
}
