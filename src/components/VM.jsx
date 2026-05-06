import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const ServiceCoverage = () => {
  const [isMobile, setIsMobile] = useState(false);
  const videoRef = useRef(null);

  // Detect screen size
  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  // Control video playback
  useEffect(() => {
    if (videoRef.current) {
      if (isMobile) {
        videoRef.current.pause();
        videoRef.current.removeAttribute("autoplay");
      } else {
        videoRef.current.play().catch(() => {});
      }
    }
  }, [isMobile]);

  const locations = [
    { name: "Kochi Hub", top: "68%", left: "43%" },
    { name: "Coimbatore Hub", top: "72%", left: "52%" },
    { name: "Andhra Hub", top: "45%", left: "57%" },
    { name: "Mysore Hub", top: "52%", left: "42%" },
    { name: "Telangana Hub", top: "24%", left: "52%" },
  ];

  return (
    <section className="w-full py-20 sm:py-24 lg:py-28 bg-gray-50 dark:bg-[#0b0b0b] text-secondary dark:text-white relative overflow-hidden transition-colors duration-300">

      {/* glow */}
      <div className="absolute top-[-120px] left-1/2 -translate-x-1/2 w-[400px] sm:w-[500px] h-[400px] sm:h-[500px] bg-white/5 rounded-full blur-3xl"></div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10">

        {/* TOP */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 sm:gap-12 mb-14 sm:mb-16">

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
              <p className="text-primary text-[10px] sm:text-xs tracking-[0.2em] uppercase font-semibold">
                Service Coverage
              </p>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-secondary dark:text-white">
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
            className="flex gap-6 sm:gap-10 md:gap-12"
          >
            <div>
              <p className="text-2xl sm:text-3xl font-bold">16+</p>
              <p className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider">
                Branches
              </p>
            </div>

            <div>
              <p className="text-2xl sm:text-3xl font-bold">4</p>
              <p className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider">
                States
              </p>
            </div>
          </motion.div>
        </div>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-[1.6fr_1fr] gap-6 sm:gap-8 items-start">

          {/* LEFT MAP */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative group"
          >
            <div className="relative rounded-xl overflow-hidden p-4 sm:p-6">

              {/* MAP IMAGE */}
              <img
                src="/mapTB4.png"
                alt="Kerala Map"
                className="w-full h-[260px] sm:h-[320px] md:h-[380px] lg:h-[420px] object-contain mx-auto grayscale"
              />

              {/* overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>

              {/* text */}
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 md:bottom-8 md:left-8 max-w-[75%] sm:max-w-xs">
                <div className="w-6 sm:w-8 h-[2px] bg-primary mb-2 sm:mb-3"></div>

                <h2 className="text-sm sm:text-base md:text-lg font-medium text-white leading-relaxed">
                  Trusted uPVC Windows & Doors
                  <span className="block text-white/80">
                    Expert Fabricators & Manufacturers
                  </span>
                </h2>

                <p className="text-[10px] sm:text-[11px] tracking-widest uppercase text-primary/90 mt-2 sm:mt-3">
                  Kannur · Kerala
                </p>
              </div>

              {/* markers */}
              {locations.map((item, i) => (
                <div
                  key={i}
                  className="absolute"
                  style={{ top: item.top, left: item.left }}
                >
                  <span className="w-2 h-2 bg-black/70 rounded-full"></span>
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
                ref={videoRef}
                src="/videos/TECHNOWIN.mp4"
                muted
                loop
                controls={isMobile}
                playsInline
                className="w-full h-[180px] sm:h-[200px] md:h-[220px] lg:h-[240px] object-cover"
              />
            </div>

            {/* text */}
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed mt-5 sm:mt-6">
              Our strategically placed network ensures faster execution,
              reliable service, and consistent product quality across all
              major regions in South India.
            </p>

            {/* regions */}
            <div className="flex flex-wrap gap-4 sm:gap-6 text-[11px] sm:text-xs tracking-wide text-secondary/70 dark:text-white/70 mt-5 sm:mt-6">
              {["Kerala", "Tamil Nadu", "Karnataka", "Andhra Pradesh"].map(
                (region, i) => (
                  <span key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    {region}
                  </span>
                )
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ServiceCoverage;
