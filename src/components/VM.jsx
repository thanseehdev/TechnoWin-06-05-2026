import React from "react";
import { motion } from "framer-motion";

const ServiceCoverage = () => {
  const locations = [
    { name: "Kochi Hub", top: "68%", left: "43%" },
    { name: "Coimbatore Hub", top: "72%", left: "52%" },
    { name: "Andhra Hub", top: "45%", left: "57%" },
    { name: "Mysore Hub", top: "52%", left: "42%" },
    { name: "Telangana Hub", top: "24%", left: "52%" },
  ];

  return (
    <section className="w-full py-28 bg-gray-50 dark:bg-[#0b0b0b] text-secondary dark:text-white relative overflow-hidden transition-colors duration-300">

      {/* glow */}
      <div className="absolute top-[-120px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl"></div>

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">

        {/* TOP */}
        <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-16">

          {/* heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-lg"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-[1px] bg-primary"></div>
              <p className="text-primary text-xs tracking-[0.2em] uppercase font-semibold">
                Service Coverage
              </p>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight text-secondary dark:text-white">
              Network That
              <span className="block text-gray-400 dark:text-gray-500 italic">
                Moves Faster
              </span>
            </h2>
          </motion.div>

          {/* stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex gap-12"
          >
            <div>
              <p className="text-3xl font-bold text-secondary dark:text-white">16+</p>
              <p className="text-xs text-gray-500 dark:text-gray-500 uppercase tracking-wider">
                Branches
              </p>
            </div>

            <div>
              <p className="text-3xl font-bold text-secondary dark:text-white">4</p>
              <p className="text-xs text-gray-500 dark:text-gray-500 uppercase tracking-wider">
                States
              </p>
            </div>
          </motion.div>
        </div>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-[1.6fr_1fr] gap-8 items-start">

          {/* LEFT MAP */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* 👇 group added here */}
            <div className="relative rounded-sm overflow-hidden bg-white dark:bg-white/5 border border-secondary/10 dark:border-white/10 p-6 group shadow-xl">

              <img
                src="/mapTB2.PNG"
                alt="Map"
                className="w-full h-[360px] object-contain mx-auto opacity-90"
              />

              {/* MARKERS */}
              {locations.map((item, i) => (
                <div
                  key={i}
                  className="absolute"
                  style={{ top: item.top, left: item.left }}
                >
                  {/* dot */}
                  <span className="w-2 h-2 bg-primary rounded-full block animate-ping"></span>
                  <span className="w-2 h-2 bg-primary rounded-full absolute top-0"></span>

                  {/* label (ALL show on map hover) */}
                  <div
                    className="absolute left-3 top-[-8px] opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none"
                    style={{ transitionDelay: `${i * 80}ms` }} // nice stagger
                  >
                    <div className="bg-white dark:bg-black/90 text-secondary dark:text-white text-[10px] px-2 py-1 rounded whitespace-nowrap border border-secondary/10 dark:border-white/10 shadow-lg">
                      {item.name}
                    </div>
                  </div>
                </div>
              ))}

            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-between h-full py-2"
          >
            {/* video */}
            <div className="rounded-sm overflow-hidden border border-secondary/10 dark:border-white/10 shadow-xl">
              <video
                src="/videos/TECHNOWIN.mp4"
                autoPlay
                muted
                loop
                className="w-full h-[220px] object-fill"
              />
            </div>

            {/* text */}
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-6">
              Our strategically placed network ensures faster execution,
              reliable service, and consistent product quality across all
              major regions in South India.
            </p>

            {/* regions */}
            <div className="flex flex-wrap gap-6 text-xs tracking-wide text-secondary/70 dark:text-white/70 mt-6">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                Kerala
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                Tamil Nadu
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                Karnataka
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                Andhra Pradesh
              </span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ServiceCoverage;
