import { useState } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";
import FloatingButtons from "../components/FloatingButtons"
import { HashLink } from "react-router-hash-link";

const products = [
  {
    id: 1,
    name: "Sliding uPVC Windows",
    subtitle: "Space-saving horizontal sliding windows",
    image: "/products/slidingW.png",
    badge: "Most Popular",
    description:
      "A smooth horizontal sliding system designed for apartments and compact spaces where swing clearance is not available.",
    features: [
      "Horizontal sliding on tracks",
      "Space-saving design",
      "Smooth and low-noise operation",
      "Optional mosquito mesh",
      "Low maintenance and durable"
    ],
    idealFor: ["Apartments", "Balconies"],
    best: "Best for compact spaces"
  },
  {
    id: 2,
    name: "Casement uPVC Windows",
    subtitle: "Openable windows with excellent sealing",
    image: "/products/casementW.png",
    badge: "High Sealing",
    description:
      "Classic openable windows that swing inward or outward, offering excellent ventilation and airtight sealing.",
    features: [
      "Inward or outward opening",
      "Multi-point locking system",
      "Excellent air-tight sealing",
      "Noise and dust reduction",
      "Strong hinges for durability"
    ],
    idealFor: ["Bedrooms", "Living Rooms"],
    best: "Best for ventilation and sealing"
  },
  {
    id: 3,
    name: "Tilt & Turn Windows",
    subtitle: "Dual-function premium European system",
    image: "/products/tilt&turnW.png",
    badge: "Premium",
    description:
      "Advanced window system with dual opening modes for safe ventilation and full access cleaning.",
    features: [
      "Tilt opening for ventilation",
      "Turn opening for full access",
      "High safety design",
      "Easy cleaning from inside",
      "Modern premium mechanism"
    ],
    idealFor: ["Modern Homes", "Apartments"],
    best: "Best for safety and modern living"
  },
  {
    id: 4,
    name: "Fixed uPVC Windows",
    subtitle: "Maximum light with zero opening",
    image: "/products/fixedW.png",
    badge: "Max Glass",
    description:
      "Non-openable windows designed to allow maximum daylight and uninterrupted outside views.",
    features: [
      "Non-openable design",
      "Maximum glass area",
      "Enhances natural lighting",
      "Strong and durable frame",
      "Minimal maintenance"
    ],
    idealFor: ["Elevations", "Living Areas"],
    best: "Best for lighting and views"
  },
  {
    id: 5,
    name: "Combination Windows",
    subtitle: "Custom mix of styles for better performance",
    image: "/products/combinationW.png",
    badge: "Custom Design",
    description:
      "A combination of fixed and openable window styles to balance ventilation, lighting, and aesthetics.",
    features: [
      "Mix of fixed and sliding/casement",
      "Customizable design",
      "Improved functionality",
      "Better airflow and lighting",
      "Architectural flexibility"
    ],
    idealFor: ["Custom Homes", "Modern Designs"],
    best: "Best for customized requirements"
  },
  {
    id: 6,
    name: "Bay Windows",
    subtitle: "Stylish outward projecting windows",
    image: "/products/bayW.png",
    badge: "Luxury",
    description:
      "Windows that project outward from the wall, creating additional interior space and a premium look.",
    features: [
      "Projects outside the wall",
      "Creates extra indoor space",
      "Wide-angle outside view",
      "Elegant and premium look",
      "Improves ventilation and light"
    ],
    idealFor: ["Villas", "Luxury Homes"],
    best: "Best for premium aesthetics"
  },
  {
    id: 7,
    name: "Top Hung Windows",
    subtitle: "Outward opening windows for all-weather ventilation",
    image: "/products/tophungW.png",
    badge: "All Weather",
    description:
      "Top-hinged windows that open outward, allowing ventilation even during rain.",
    features: [
      "Top-hinged outward opening",
      "Can remain open during rain",
      "Good for small spaces",
      "Prevents water entry",
      "Compact and functional design"
    ],
    idealFor: ["Bathrooms", "Utility Areas"],
    best: "Best for ventilation in small spaces"
  }
];

const colors = [
  { name: "Classic White", value: "#ffffff" },
  { name: "Golden Oak", value: "#B68D40" },
  { name: "Walnut Brown", value: "#8C6239" },
  { name: "Graphite Grey", value: "#222222" },
  { name: "Matte Black", value: "#000000" }
];

export default function ProductPage2() {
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
                Premium uPVC Window Systems
              </h1>
            </div>

            <div className="lg:text-right">
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Explore durable, elegant and weather-resistant window systems for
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
                  Window Types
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


